import Paciente from '#models/pacientes.js';
import { NodemailerAdapter } from '#useCases/@adapters/NodemailerAdapter.js';
import dotenv from 'dotenv';

dotenv.config();

export class EnviarEmailAvisoUseCase {
    constructor(emailAdapter = new NodemailerAdapter()) {
        this.emailAdapter = emailAdapter;
    }

    async execute(assunto, mensagem, idsPacientes = []) {
        let pacientes;

        if (idsPacientes.length > 0) {
            pacientes = await Paciente.find({
                _id: { $in: idsPacientes },
                ativo: true
            });
        } else {
            pacientes = await Paciente.find({ ativo: true });
        }

        if (pacientes.length === 0) {
            const error = new Error('Nenhum paciente encontrado');
            error.statusCode = 404;
            throw error;
        }

        const resultados = [];
        let enviados = 0;
        let falhas = 0;

        for (const paciente of pacientes) {
            try {
                const primeiroNome = paciente.nome.split(' ')[0];
                const resultado = await this.emailAdapter.enviarEmail({
                    to: paciente.email,
                    subject: assunto,
                    html: this.gerarHTMLAviso(primeiroNome, assunto, mensagem)
                });

                enviados++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'enviado',
                    messageId: resultado.messageId
                });
            } catch (error) {
                falhas++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'erro',
                    erro: error.message
                });
            }
        }

        return {
            enviados,
            falhas,
            total: pacientes.length,
            detalhes: resultados
        };
    }

    gerarHTMLAviso(nome, assunto, mensagem) {
        const senderName = process.env.SENDER_NAME || 'Leonardo de Lima';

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
        .message { font-size: 16px; margin: 20px 0; color: #506175; white-space: pre-line; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${assunto}</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p class="message">${mensagem}</p>
            <div class="signature">
                <p>Atenciosamente,</p>
                <p><strong>${senderName}</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>NutriPlanner - Sistema de Nutrição</p>
        </div>
    </div>
</body>
</html>
        `;
    }
}
