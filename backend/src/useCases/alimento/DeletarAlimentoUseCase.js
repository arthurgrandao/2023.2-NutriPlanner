import Alimento from '../../models/alimentos.js';

export default class DeletarAlimentoUseCase {
    async execute(idPaciente, idAlimento) {
        const alimentoDeletado = await Alimento.findOneAndDelete({ _id: idAlimento, idPaciente });

        if (!alimentoDeletado) {
            throw new Error("Alimento não encontrado!");
        }

        return alimentoDeletado;
    }
}
