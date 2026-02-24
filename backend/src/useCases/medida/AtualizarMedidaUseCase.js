import Medida from '#models/medidas.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class AtualizarMedidaUseCase {
    async execute(idMedida, atualizacoes) {
        const medida = await Medida.findById(idMedida);

        if (!medida) {
            throw new NotFoundError('Medida não encontrada!');
        }

        delete atualizacoes.idPaciente;
        delete atualizacoes.dtEmissao;

        const medidaAtualizada = await Medida.findByIdAndUpdate(
            idMedida,
            atualizacoes,
            { new: true, runValidators: true }
        );

        return medidaAtualizada;
    }
}
