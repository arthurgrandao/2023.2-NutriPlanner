import Vegetal from '../../models/vegetais.js';

export default class DeletarVegetalUseCase {
    async execute(idPaciente, idVegetal) {
        const vegetalDeletado = await Vegetal.findOneAndDelete({ _id: idVegetal, idPaciente });

        if (!vegetalDeletado) {
            throw new Error("Vegetal não encontrado!");
        }

        return vegetalDeletado;
    }
}
