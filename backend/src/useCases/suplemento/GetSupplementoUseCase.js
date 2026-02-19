import Suplemento from '../../models/suplementos.js';

export default class GetSupplementoUseCase {
    async execute(idPaciente, idSuplemento) {
        const suplemento = await Suplemento.findOne({ _id: idSuplemento, idPaciente });

        if (!suplemento) {
            throw new Error("Suplemento não encontrado!");
        }

        return suplemento;
    }
}
