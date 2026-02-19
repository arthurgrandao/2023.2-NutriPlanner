import Suplemento from '../../models/suplementos.js';

export default class GetSupplementosUseCase {
    async execute(idPaciente) {
        const suplementos = await Suplemento.find({ idPaciente });

        return suplementos;
    }
}
