import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { EmailService } from '#services/EmailService.js';

export class CancelarConsultaUseCase {
  constructor() {
    this.emailService = new EmailService();
  }

  async execute(idPaciente, idConsulta) {
    const consulta = await Consulta.findOne({
      '_id': idConsulta,
      'idPaciente': idPaciente
    });

    if (!consulta) {
      const error = new Error('Consulta ou Paciente inválido');
      error.statusCode = 404;
      throw error;
    }

    if (consulta.dtInicio <= new Date()) {
      const error = new Error('Não é possível cancelar uma consulta passada');
      error.statusCode = 400;
      throw error;
    }

    const paciente = await Paciente.findById(idPaciente, 'nome email');

    // Cria o evento iCalendar com status CANCELLED
    const dtInicio = consulta.dtInicio;
    const dtFim = consulta.dtFim;
    const event = {
      productId: 'Leonardo de Lima/NutriPlanner',
      start: [dtInicio.getFullYear(), dtInicio.getMonth() + 1, dtInicio.getDate(), dtInicio.getHours(), dtInicio.getMinutes()],
      end: [dtFim.getFullYear(), dtFim.getMonth() + 1, dtFim.getDate(), dtFim.getHours(), dtFim.getMinutes()],
      title: 'Consulta Nutricional',
      location: consulta.local,
      status: 'CANCELLED',
      busyStatus: 'FREE',
      organizer: { name: 'Leonardo de Lima', email: 'leopktibia@hotmail.com' },
      method: 'CANCEL',
      attendees: [{ name: paciente.nome, email: paciente.email, rsvp: true, partstat: 'DECLINED', role: 'REQ-PARTICIPANT' }],
      uid: consulta.uid,
    }

    const { error, value } = ics.createEvent(event);

    if (error) {
      const err = new Error('Erro ao criar o evento iCalendar');
      err.statusCode = 500;
      throw err;
    }

    const arqIcs = value;

    // Remove a consulta do banco de dados
    await Consulta.findByIdAndDelete(idConsulta);

    // Enviar email de cancelamento
    await this.emailService.enviarCancelamentoConsulta(paciente, {
      dtInicio: consulta.dtInicio,
      local: consulta.local,
      icalEvent: arqIcs
    });

    return consulta;
  }
}
