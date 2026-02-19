import Paciente from '@/models/pacientes.js';
import { EmailService } from '@/services/EmailService.js';

export class EnviarEmailAniversarioUseCase {
    constructor() {
        this.emailService = new EmailService();
    }

    /**
     * Executar envio de emails de aniversário
     * Busca pacientes que fazem aniversário hoje e envia email
     */
    async execute() {
        const dataAtual = new Date();

        // Buscar pacientes que fazem aniversário hoje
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

        // Enviar email para cada paciente
        for (const paciente of pacientes) {
            const resultado = await this.emailService.enviarAniversario(paciente);

            if (resultado.sucesso) {
                enviados++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'enviado',
                    messageId: resultado.messageId
                });
            } else {
                falhas++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'erro',
                    erro: resultado.erro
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
}
