import Medida from '@/models/medidas.js';
import Paciente from '@/models/pacientes.js';

export class ObterMedidasPacienteUseCase {
    async execute(idPaciente) {
        try {
            // Verificar se paciente existe
            const paciente = await Paciente.findById(idPaciente);
            if (!paciente) {
                const error = new Error('Paciente não encontrado!');
                error.statusCode = 404;
                throw error;
            }

            // Obter todas as medidas do paciente
            const medidas = await Medida.find({ idPaciente }).sort({ dtEmissao: -1 });

            return medidas;
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = err.statusCode || 400;
            throw error;
        }
    }
}
