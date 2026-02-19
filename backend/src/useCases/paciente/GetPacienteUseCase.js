import Paciente from '@/models/pacientes.js';
import Medida from '@/models/medidas.js';

export class GetPacienteUseCase {
    async execute(pacienteId) {
        const paciente = await Paciente.findById(pacienteId);

        if(!paciente) {
            const error = new Error('Paciente não encontrado');
            error.statusCode = 404;
            throw error;
        }

        const medida = await Medida.findOne({idPaciente: paciente._id});

        if(!medida){
            const error = new Error('Medida não encontrada para este paciente');
            error.statusCode = 404;
            throw error;
        }

        return {
            paciente: paciente,
            medida: medida
        };
    }
}
