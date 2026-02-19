import Paciente from '@/models/pacientes.js';
import Medida from '@/models/medidas.js';

export class CadastroPacienteUseCase {
    async execute(pacienteData, medidaData) {
        let newPaciente;
        let newMedida;
        
        try {
            // Criar o Paciente
            newPaciente = await Paciente.create(pacienteData);

            // Adicionar o id do Paciente às informações da Medida
            const medidaDataComId = {
                idPaciente: newPaciente._id,
                ...medidaData,
            };

            // Criar a Medida
            newMedida = await Medida.create(medidaDataComId);

            return { 
                paciente: newPaciente,
                medida: newMedida
            };
        } catch (err) {
            // Se houver um erro em qualquer uma das etapas, desfazer as operações já realizadas
            if (newPaciente) {
                await Paciente.deleteOne({ _id: newPaciente._id });
            }
        
            if (newMedida) {
                await Medida.deleteOne({ _id: newMedida._id });
            }
        
            const error = new Error(err.message);
            error.statusCode = 400;
            throw error;
        }
    }
}
