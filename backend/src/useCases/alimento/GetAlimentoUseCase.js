import Alimento from '../../models/alimentos.js';

export default class GetAlimentoUseCase {
    async execute(idPaciente, idAlimento) {
        const alimento = await Alimento.findOne({ _id: idAlimento, idPaciente });

        if (!alimento) {
            throw new Error("Alimento não encontrado!");
        }

        return alimento;
    }
}
