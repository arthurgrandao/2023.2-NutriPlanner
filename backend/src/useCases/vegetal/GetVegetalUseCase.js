import Vegetal from '../../models/vegetais.js';

export default class GetVegetalUseCase {
    async execute(idPaciente, idVegetal) {
        const vegetal = await Vegetal.findOne({ _id: idVegetal, idPaciente });

        if (!vegetal) {
            throw new Error("Vegetal não encontrado!");
        }

        return vegetal;
    }
}
