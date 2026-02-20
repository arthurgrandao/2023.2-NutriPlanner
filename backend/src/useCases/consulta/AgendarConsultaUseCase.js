import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { NodemailerAdapter } from '#adapters/NodemailerAdapter.js';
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
  constructor(emailAdapter = new NodemailerAdapter()) {
    this.emailAdapter = emailAdapter;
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

    // Enviar email usando o adapter
    const dataFormatada = dataInicio.toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });

    await this.emailAdapter.enviarEmail({
      to: paciente.email,
      subject: `Agendamento de Consulta Nutricional - ${dataFormatada}`,
      html: this.gerarHTMLAgendamento(paciente.nome, dataFormatada, local),
      icalEvent: arqIcs
    });

    return consulta;
  }

  gerarHTMLAgendamento(nome, data, local) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #76BFAC 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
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
            <h1>Consulta Agendada!</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Sua consulta nutricional foi agendada com sucesso. Segue os detalhes:</p>

            <div class="info-box">
                <strong>Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>Local:</strong> ${local}
            </div>
            <div class="info-box">
                <strong>Duração:</strong> 50 minutos
            </div>

            <p>Caso queira que essa consulta conste na sua agenda, o arquivo .ics em anexo pode ser importado diretamente em sua agenda.</p>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Qualquer dúvida ou necessidade de reagendamento, entre em contato conosco.
            </p>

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
