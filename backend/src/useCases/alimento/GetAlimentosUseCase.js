import Alimento from '../../models/alimentos.js';

export default class GetAlimentosUseCase {
    async execute(idPaciente) {
        const alimentos = await Alimento.find({ idPaciente });

        return alimentos;
    }
}
