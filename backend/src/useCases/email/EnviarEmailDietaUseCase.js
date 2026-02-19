import Paciente from '@/models/pacientes.js';
import Dieta from '@/models/dietas.js';
import { EmailService } from '@/services/EmailService.js';
import { PDFService } from '@/services/PDFService.js';

export class EnviarEmailDietaUseCase {
    constructor() {
        this.emailService = new EmailService();
        this.pdfService = new PDFService();
    }

    /**
     * Enviar email com PDF de dieta para o paciente
     * @param {string} idPaciente - ID do paciente
     * @param {string} idDieta - ID da dieta
     */
    async execute(idPaciente, idDieta) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            const error = new Error('Paciente nao encontrado');
            error.statusCode = 404;
            throw error;
        }

        const dieta = await Dieta.findOne({ _id: idDieta, idPaciente })
            .populate('vegetaisSugeridos')
            .populate('suplementacao.idSuplemento')
            .populate('refeicoes.alimentos.idAlimento');

        if (!dieta) {
            const error = new Error('Dieta nao encontrada');
            error.statusCode = 404;
            throw error;
        }

        const resultadoPDF = await this.pdfService.gerarPDFDieta(dieta, paciente);
        if (!resultadoPDF.sucesso) {
            const error = new Error('Erro ao gerar PDF da dieta');
            error.statusCode = 500;
            throw error;
        }

        const anexos = [{
            filename: resultadoPDF.nome,
            content: resultadoPDF.pdf
        }];

        const resultado = await this.emailService.enviarAviso(
            [paciente],
            'Seu Plano Alimentar',
            'Segue em anexo o seu plano alimentar atualizado.',
            anexos
        );

        return resultado;
    }
}
