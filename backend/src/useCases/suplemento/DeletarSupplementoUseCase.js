import Suplemento from '../../models/suplementos.js';

export default class DeletarSupplementoUseCase {
    async execute(idPaciente, idSuplemento) {
        const suplementoDeletado = await Suplemento.findOneAndDelete({ _id: idSuplemento, idPaciente });

        if (!suplementoDeletado) {
            throw new Error("Suplemento não encontrado!");
        }

        return suplementoDeletado;
    }
}
