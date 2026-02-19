import Dieta from '@/models/dietas.js';

export class EditarDietaUseCase {
    async execute(idPaciente, idDieta, dietaData) {
        const dieta = await Dieta.findOneAndUpdate(
            { _id: idDieta, idPaciente },
            dietaData,
            { new: true, runValidators: true }
        );

        if (!dieta) {
            const error = new Error('Dieta nao encontrada');
            error.statusCode = 404;
            throw error;
        }

        return {
            dieta
        };
    }
}
