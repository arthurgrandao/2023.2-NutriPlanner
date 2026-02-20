import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { NodemailerAdapter } from '#adapters/NodemailerAdapter.js';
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
  constructor(emailAdapter = new NodemailerAdapter()) {
    this.emailAdapter = emailAdapter;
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

    // Enviar email usando o adapter
    const dataFormatada = consulta.dtInicio.toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });

    await this.emailAdapter.enviarEmail({
      to: paciente.email,
      subject: `Reagendamento de Consulta Nutricional - ${dataFormatada}`,
      html: this.gerarHTMLReagendamento(paciente.nome, dataFormatada, consulta.local),
      icalEvent: arqIcs
    });

    return consulta;
  }

  gerarHTMLReagendamento(nome, data, local) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background: #f0f5f3; border-left: 4px solid #68a797; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .info-box strong { display: block; color: #68a797; margin-bottom: 5px; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Consulta Reagendada!</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Sua consulta nutricional foi reagendada. Veja os novos detalhes:</p>

            <div class="info-box">
                <strong>Nova Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>Local:</strong> ${local}
            </div>
            <div class="info-box">
                <strong>Duração:</strong> 50 minutos
            </div>

            <p>O arquivo atualizado em anexo pode ser importado em sua agenda.</p>

            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática. Por favor, não responda.</p>
        </div>
    </div>
</body>
</html>
    `;
  }
}
