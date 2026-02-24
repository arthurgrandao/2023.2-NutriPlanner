import Paciente from '#models/pacientes.js';
import { NodemailerAdapter } from '#useCases/@adapters/NodemailerAdapter.js';

export class EnviarEmailAniversarioUseCase {
    constructor(emailAdapter = new NodemailerAdapter()) {
        this.emailAdapter = emailAdapter;
    }

    async execute() {
        const dataAtual = new Date();

        const pacientes = await Paciente.find({
            $expr: {
                $and: [
                    { $eq: [{ $month: "$dtNascimento" }, dataAtual.getMonth() + 1] },
                    { $eq: [{ $dayOfMonth: "$dtNascimento" }, dataAtual.getDate()] },
                ]
            },
            ativo: true
        });

        const resultados = [];
        let enviados = 0;
        let falhas = 0;

        for (const paciente of pacientes) {
            try {
                const primeiroNome = paciente.nome.split(' ')[0];
                const resultado = await this.emailAdapter.enviarEmail({
                    to: paciente.email,
                    subject: 'Feliz aniversário! 🎉',
                    html: this.gerarHTMLAniversario(primeiroNome)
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

    gerarHTMLAniversario(nome) {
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
        .message { font-size: 16px; margin: 20px 0; color: #506175; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Feliz Aniversário! 🎉</h1>
        </div>
        <div class="content">
            <p>Bom dia ${nome},</p>
            <div class="emoji">🎂🎈🎁</div>
            <p class="message">Passando para felicitar por mais um ano de vida. Que você tenha um novo ciclo maravilhoso e alcance todos os seus objetivos.</p>
            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática.</p>
        </div>
    </div>
</body>
</html>
        `;
    }
}
