import Medida from '@/models/medidas.js';
import Paciente from '@/models/pacientes.js';

export class CriarMedidaUseCase {
    async execute(idPaciente, medidaData) {
        try {
            // Verificar se paciente existe
            const paciente = await Paciente.findById(idPaciente);
            if (!paciente) {
                const error = new Error('Paciente não encontrado!');
                error.statusCode = 404;
                throw error;
            }

            // Criar a medida com o idPaciente
            const novaMedida = await Medida.create({
                idPaciente,
                ...medidaData,
            });

            return novaMedida;
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = err.statusCode || 400;
            throw error;
        }
    }
}
