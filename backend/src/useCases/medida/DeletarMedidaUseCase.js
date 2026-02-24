import Medida from '#models/medidas.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class DeletarMedidaUseCase {
    async execute(idMedida) {
        const medida = await Medida.findById(idMedida);

        if (!medida) {
            throw new NotFoundError('Medida não encontrada!');
        }

        await Medida.findByIdAndDelete(idMedida);

        return { mensagem: 'Medida deletada com sucesso!' };
    }
}
