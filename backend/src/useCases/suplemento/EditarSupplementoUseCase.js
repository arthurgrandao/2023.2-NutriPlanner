import Suplemento from '../../models/suplementos.js';

export default class EditarSupplementoUseCase {
    async execute(idPaciente, idSuplemento, dadosAtualizados) {
        const suplementoAtualizado = await Suplemento.findOneAndUpdate(
            { _id: idSuplemento, idPaciente },
            dadosAtualizados,
            { new: true, runValidators: true }
        );

        if (!suplementoAtualizado) {
            throw new Error("Suplemento não encontrado!");
        }

        return suplementoAtualizado;
    }
}
