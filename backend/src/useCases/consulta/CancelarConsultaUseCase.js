import ics from 'ics';
import Paciente from '#models/pacientes.js';
import Consulta from '#models/consultas.js';
import { NodemailerAdapter } from '#adapters/NodemailerAdapter.js';

export class CancelarConsultaUseCase {
  constructor(emailAdapter = new NodemailerAdapter()) {
    this.emailAdapter = emailAdapter;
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

    // Enviar email de cancelamento usando o adapter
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
      subject: `Cancelamento de Consulta Nutricional - ${dataFormatada}`,
      html: this.gerarHTMLCancelamento(paciente.nome, dataFormatada, consulta.local),
      icalEvent: arqIcs
    });

    return consulta;
  }

  gerarHTMLCancelamento(nome, data, local) {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #c0392b 0%, #e74c3c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background: #fdf2f2; border-left: 4px solid #e74c3c; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .info-box strong { display: block; color: #c0392b; margin-bottom: 5px; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Consulta Cancelada</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Informamos que sua consulta nutricional foi cancelada. Seguem os detalhes da consulta cancelada:</p>

            <div class="info-box">
                <strong>Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>Local:</strong> ${local}
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Caso deseje reagendar, entre em contato conosco.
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
