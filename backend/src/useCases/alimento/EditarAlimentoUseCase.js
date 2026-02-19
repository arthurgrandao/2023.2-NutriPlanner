import Alimento from '../../models/alimentos.js';

export default class EditarAlimentoUseCase {
    async execute(idPaciente, idAlimento, dadosAtualizados) {
        const alimentoAtualizado = await Alimento.findOneAndUpdate(
            { _id: idAlimento, idPaciente },
            dadosAtualizados,
            { new: true, runValidators: true }
        );

        if (!alimentoAtualizado) {
            throw new Error("Alimento não encontrado!");
        }

        return alimentoAtualizado;
    }
}
