import Paciente from '#models/pacientes.js';
import Treino from '#models/treinos.js';
import { NodemailerAdapter } from '#useCases/@adapters/NodemailerAdapter.js';
import { GerarPDFTreinoUseCase } from '#useCases/pdf/GerarPDFTreinoUseCase.js';

export class EnviarEmailTreinoUseCase {
    constructor(emailAdapter = new NodemailerAdapter(), gerarPDFTreinoUseCase = new GerarPDFTreinoUseCase()) {
        this.emailAdapter = emailAdapter;
        this.gerarPDFTreinoUseCase = gerarPDFTreinoUseCase;
    }

    async execute(idPaciente, idTreino) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            const error = new Error('Paciente nao encontrado');
            error.statusCode = 404;
            throw error;
        }

        const treino = await Treino.findOne({ _id: idTreino, idPaciente })
            .populate('sessoes.exercicios.idExercicio');
        if (!treino) {
            const error = new Error('Treino nao encontrado');
            error.statusCode = 404;
            throw error;
        }

        const resultadoPDF = await this.gerarPDFTreinoUseCase.execute(treino, paciente);
        if (!resultadoPDF.sucesso) {
            const error = new Error('Erro ao gerar PDF do treino');
            error.statusCode = 500;
            throw error;
        }

        const resultado = await this.emailAdapter.enviarEmail({
            to: paciente.email,
            subject: 'Seu Plano de Treino',
            html: this.gerarHTML(paciente.nome.split(' ')[0]),
            attachments: [{
                filename: resultadoPDF.nome,
                content: resultadoPDF.pdf
            }]
        });

        return resultado;
    }

    gerarHTML(nome) {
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
            <h1>Seu Plano de Treino</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p class="message">Segue em anexo o seu plano de treino atualizado.</p>
            <div class="signature">
                <p>Atenciosamente,</p>
                <p><strong>Leonardo de Lima</strong></p>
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
