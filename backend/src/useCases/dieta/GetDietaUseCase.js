import Dieta from '#models/dietas.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class GetDietaUseCase {
    async execute(idPaciente, idDieta) {
        const dieta = await Dieta.findOne({ _id: idDieta, idPaciente })
            .populate('vegetaisSugeridos')
            .populate('refeicoes.alimentos.idAlimento')
            .populate('suplementacao.idSuplemento');

        if (!dieta) {
            throw new NotFoundError('Dieta não encontrada!');
        }

        return {
            dieta
        };
    }
}
