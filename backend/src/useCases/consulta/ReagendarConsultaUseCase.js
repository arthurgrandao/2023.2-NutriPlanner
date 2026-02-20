import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { EmailService } from '#services/EmailService.js';
import dotenv from 'dotenv';

dotenv.config();

const checarHorario = async (dataInicio, dataFim) => {
  if (dataInicio <= new Date()) {
    return false;
  }

  const consultaExistente = await Consulta.findOne({
    $or: [
      { dtInicio: { $lt: dataFim }, dtFim: { $gt: dataInicio } },
    ]
  });

  if (consultaExistente != null)
    return false;
  return true;
};

export class ReagendarConsultaUseCase {
  constructor() {
    this.emailService = new EmailService();
  }

  async execute(idPaciente, idConsulta, dtInicio, dtFim, local) {
    const dataInicio = new Date(dtInicio);
    const dataFim = new Date(dtFim);
    const horarioDisponivel = await checarHorario(dataInicio, dataFim);

    if (!horarioDisponivel) {
      const error = new Error('Horario indisponível');
      error.statusCode = 404;
      throw error;
    }

    let updateFields = {};

    if (dtInicio !== undefined && dtInicio !== null) {
      updateFields.dtInicio = dataInicio;
    }

    if (dtFim !== undefined && dtFim !== null) {
      updateFields.dtFim = dataFim;
    }

    if (local !== undefined && local !== null) {
      updateFields.local = local;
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
    const dtInicioConsulta = consulta.dtInicio;
    const dtFimConsulta = consulta.dtFim;
    const event = {
      productId: 'Leonardo de Lima/NutriPlanner',
      start: [dtInicioConsulta.getFullYear(), dtInicioConsulta.getMonth() + 1, dtInicioConsulta.getDate(), dtInicioConsulta.getHours(), dtInicioConsulta.getMinutes()],
      end: [dtFimConsulta.getFullYear(), dtFimConsulta.getMonth() + 1, dtFimConsulta.getDate(), dtFimConsulta.getHours(), dtFimConsulta.getMinutes()],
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
      dtInicio: consulta.dtInicio,
      dtFim: consulta.dtFim,
      local: consulta.local,
      icalEvent: arqIcs
    });

    return consulta;
  }
}
