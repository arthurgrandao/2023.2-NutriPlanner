import Vegetal from '../../models/vegetais.js';

export default class EditarVegetalUseCase {
    async execute(idPaciente, idVegetal, dadosAtualizados) {
        const vegetalAtualizado = await Vegetal.findOneAndUpdate(
            { _id: idVegetal, idPaciente },
            dadosAtualizados,
            { new: true, runValidators: true }
        );

        if (!vegetalAtualizado) {
            throw new Error("Vegetal não encontrado!");
        }

        return vegetalAtualizado;
    }
}
