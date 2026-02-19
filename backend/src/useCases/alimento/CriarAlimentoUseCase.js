import Alimento from '../../models/alimentos.js';

export default class CriarAlimentoUseCase {
    async execute(idPaciente, dadosAlimento) {
        const alimentoData = {
            idPaciente,
            ...dadosAlimento
        };

        const novoAlimento = await Alimento.create(alimentoData);

        return novoAlimento;
    }
}
