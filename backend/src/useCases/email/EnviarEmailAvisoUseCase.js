import Paciente from '@/models/pacientes.js';
import { EmailService } from '@/services/EmailService.js';

export class EnviarEmailAvisoUseCase {
    constructor() {
        this.emailService = new EmailService();
    }

    /**
     * Enviar email de aviso para pacientes
     * @param {string} assunto - Assunto do email
     * @param {string} mensagem - Mensagem do aviso
     * @param {string[]} [idsPacientes] - IDs dos pacientes (se vazio, envia para todos ativos)
     */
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

        const resultado = await this.emailService.enviarAviso(
            pacientes,
            assunto,
            mensagem
        );

        return resultado;
    }
}
