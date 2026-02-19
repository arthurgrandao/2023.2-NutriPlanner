import Vegetal from '../../models/vegetais.js';

export default class CriarVegetalUseCase {
    async execute(idPaciente, dadosVegetal) {
        const vegetalData = {
            idPaciente,
            ...dadosVegetal
        };

        const novoVegetal = await Vegetal.create(vegetalData);

        return novoVegetal;
    }
}
