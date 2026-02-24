import Medida from '#models/medidas.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class ObterMedidaUseCase {
    async execute(idMedida) {
        const medida = await Medida.findById(idMedida);

        if (!medida) {
            throw new NotFoundError('Medida não encontrada!');
        }

        return medida;
    }
}
