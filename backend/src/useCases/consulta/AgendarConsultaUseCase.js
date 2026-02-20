import nodemailer from 'nodemailer';
import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { EmailService } from '#services/EmailService.js';
import dotenv from 'dotenv';

dotenv.config();

const validarPaciente = async (paciente) => {
  if (!paciente)
    return false;
  else if (paciente.ativo === false)
    return false;

  return true;
};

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

export class AgendarConsultaUseCase {
  constructor() {
    this.emailService = new EmailService();
  }

  async execute(idPaciente, dtInicio, dtFim, local) {
    const dataInicio = new Date(dtInicio);
    const dataFim = new Date(dtFim);

    const [paciente, horarioDisponivel] = await Promise.all([
      Paciente.findById(idPaciente, 'ativo nome email'),
      checarHorario(dataInicio, dataFim)
    ]);

    const valPaciente = await validarPaciente(paciente);
    if (!valPaciente) {
      const error = new Error('Paciente inválido ou inativo');
      error.statusCode = 404;
      throw error;
    }

    if (!horarioDisponivel) {
      const error = new Error('Horario indisponível');
      error.statusCode = 404;
      throw error;
    }

    // Cria o evento iCalendar
    const event = {
      productId: 'Leonardo de Lima/NutriPlanner',
      start: [dataInicio.getFullYear(), dataInicio.getMonth() + 1, dataInicio.getDate(), dataInicio.getHours(), dataInicio.getMinutes()],
      end: [dataFim.getFullYear(), dataFim.getMonth() + 1, dataFim.getDate(), dataFim.getHours(), dataFim.getMinutes()],
      title: 'Consulta Nutricional',
      location: local,
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
      organizer: { name: 'Leonardo de Lima', email: 'leopktibia@hotmail.com' },
      attendees: [{ name: paciente.nome, email: paciente.email, rsvp: true, partstat: 'ACCEPTED', role: 'REQ-PARTICIPANT' }],
      method: 'REQUEST',
    }

    const { error, value } = ics.createEvent(event);

    if (error) {
      const err = new Error('Erro ao criar o evento iCalendar');
      err.statusCode = 500;
      throw err;
    }

    const arqIcs = value;

    // Extrai o UID
    const lines = arqIcs.split('\n');
    const uidLine = lines.find(line => line.startsWith('UID:'));
    const uid = uidLine ? uidLine.split(':')[1] : null;

    // Cadastra a consulta no banco de dados
    const consulta = await Consulta.create({
      idPaciente: paciente._id,
      dtInicio: dataInicio,
      dtFim: dataFim,
      uid: uid,
      local: local,
    });

    // Enviar email usando o EmailService
    await this.emailService.enviarAgendamentoConsulta(paciente, {
      dtInicio: dataInicio,
      dtFim: dataFim,
      local: local,
      icalEvent: arqIcs
    });

    return consulta;
  }
}
