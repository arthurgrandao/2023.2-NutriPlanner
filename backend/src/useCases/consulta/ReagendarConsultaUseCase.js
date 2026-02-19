import ics from 'ics';
import Paciente from '@/models/pacientes.js';
import Consulta from '@/models/consultas.js';
import { EmailService } from '@/services/EmailService.js';
import dotenv from 'dotenv';

dotenv.config();

const checarHorario = async (dataInicio) => {
  if (dataInicio <= new Date()) {
    return false;
  }

  const tempoMinimo = new Date(dataInicio.getTime() - 50 * 60 * 1000);
  const tempoMaximo = new Date(dataInicio.getTime() + 50 * 60 * 1000);

  const consultaExistente = await Consulta.findOne({
    dtConsulta: { $gte: tempoMinimo, $lt: tempoMaximo },
  });

  if (consultaExistente != null)
    return false;
  return true;
};

export class ReagendarConsultaUseCase {
  constructor() {
    this.emailService = new EmailService();
  }

  async execute(idPaciente, idConsulta, dtConsulta, local) {
    const data = new Date(dtConsulta);
    const horarioDisponivel = await checarHorario(data);

    if (!horarioDisponivel) {
      const error = new Error('Horario indisponível');
      error.statusCode = 404;
      throw error;
    }

    let updateFields = {};

    if ((dtConsulta !== undefined && dtConsulta !== null)) {
      updateFields = {
        ...updateFields,
        dtConsulta: dtConsulta
      };
    }

    if (local !== undefined && local !== null) {
      updateFields = {
        ...updateFields,
        local: local
      };
    }

    const consulta = await Consulta.findOneAndUpdate(
      {
        '_id': idConsulta,
        'idPaciente': idPaciente
      },
      {
        $set: updateFields
      },
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!consulta) {
      const error = new Error('Consulta ou Paciente inválido');
      error.statusCode = 404;
      throw error;
    }

    const paciente = await Paciente.findById(idPaciente, 'ativo nome email');

    // Cria o evento iCalendar
    const event = {
      productId: 'Leonardo de Lima/NutriPlanner',
      start: [data.getFullYear(), data.getMonth() + 1, data.getDate(), data.getHours(), data.getMinutes()],
      duration: { minutes: 50 },
      title: 'Consulta Nutricional',
      location: consulta.local,
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
      organizer: { name: 'Leonardo de Lima', email: 'leopktibia@hotmail.com' },
      method: 'REQUEST',
      attendees: [{ name: paciente.nome, email: paciente.email, rsvp: true, partstat: 'ACCEPTED', role: 'REQ-PARTICIPANT' }],
      uid: consulta.uid,
    }

    const { error, value } = ics.createEvent(event);

    if (error) {
      const err = new Error('Erro ao criar o evento iCalendar');
      err.statusCode = 500;
      throw err;
    }

    const arqIcs = value;

    // Enviar email usando o EmailService
    await this.emailService.enviarReagendamentoConsulta(paciente, {
      dtConsulta: data,
      local: consulta.local,
      icalEvent: arqIcs
    });

    return consulta;
  }
}
