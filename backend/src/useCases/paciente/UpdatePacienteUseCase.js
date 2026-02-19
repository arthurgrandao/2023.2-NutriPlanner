import Paciente from '@/models/pacientes.js';
import Medida from '@/models/medidas.js';

export class UpdatePacienteUseCase {
    async execute(pacienteId, pacienteData, medidaData) {
        const encontrarPaciente = await Paciente.findById(pacienteId);

        if(!encontrarPaciente){
            const error = new Error('Paciente não encontrado');
            error.statusCode = 404;
            throw error;
        }

        await Paciente.findByIdAndUpdate(pacienteId, pacienteData, {new: true});

        const medida = await Medida.findOne({idPaciente: pacienteId});

        if(!medida){
            const error = new Error('Medida não encontrada para este paciente');
            error.statusCode = 404;
            throw error;
        }

        // Atualizar medida
        const atualizarMedida = {
            ...medidaData,
            imc: (medidaData.pesoJejum / (medidaData.altura ** 2)).toFixed(2)
        };

        await Medida.findByIdAndUpdate(medida._id, atualizarMedida, {new: true});

        return {
            message: 'Paciente e medida atualizados com sucesso'
        };
    }
}
