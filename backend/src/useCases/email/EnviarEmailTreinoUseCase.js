import Paciente from '#models/pacientes.js';
import Treino from '#models/treinos.js';
import { EmailService } from '#services/EmailService.js';
import { PDFService } from '#services/PDFService.js';

export class EnviarEmailTreinoUseCase {
    constructor() {
        this.emailService = new EmailService();
        this.pdfService = new PDFService();
    }

    /**
     * Enviar email com PDF de treino para o paciente
     * @param {string} idPaciente - ID do paciente
     * @param {string} idTreino - ID do treino
     */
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

        const resultadoPDF = await this.pdfService.gerarPDFTreino(treino, paciente);
        if (!resultadoPDF.sucesso) {
            const error = new Error('Erro ao gerar PDF do treino');
            error.statusCode = 500;
            throw error;
        }

        const anexos = [{
            filename: resultadoPDF.nome,
            content: resultadoPDF.pdf
        }];

        const resultado = await this.emailService.enviarAviso(
            [paciente],
            'Seu Plano de Treino',
            'Segue em anexo o seu plano de treino atualizado.',
            anexos
        );

        return resultado;
    }
}
