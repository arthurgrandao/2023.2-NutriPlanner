import Vegetal from '../../models/vegetais.js';

export default class GetVegetaisUseCase {
    async execute(idPaciente) {
        const vegetais = await Vegetal.find({ idPaciente });

        return vegetais;
    }
}
