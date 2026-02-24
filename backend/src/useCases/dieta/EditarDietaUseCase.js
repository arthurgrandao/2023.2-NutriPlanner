import Dieta from '#models/dietas.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class EditarDietaUseCase {
    async execute(idPaciente, idDieta, dietaData) {
        delete dietaData.idPaciente;
        delete dietaData.dtEmissao;

        const dieta = await Dieta.findOneAndUpdate(
            { _id: idDieta, idPaciente },
            dietaData,
            { new: true, runValidators: true }
        );

        if (!dieta) {
            throw new NotFoundError('Dieta não encontrada!');
        }

        return {
            dieta
        };
    }
}
