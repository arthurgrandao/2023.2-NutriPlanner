import Suplemento from '../../models/suplementos.js';

export default class CriarSupplementoUseCase {
    async execute(idPaciente, dadosSuplemento) {
        const suplementoData = {
            idPaciente,
            ...dadosSuplemento
        };

        const novoSuplemento = await Suplemento.create(suplementoData);

        return novoSuplemento;
    }
}
