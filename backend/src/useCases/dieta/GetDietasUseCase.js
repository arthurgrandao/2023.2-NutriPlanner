import Dieta from '@/models/dietas.js';

export class GetDietasUseCase {
    async execute(idPaciente) {
        const dietas = await Dieta.find({ idPaciente })
            .populate('vegetaisSugeridos')
            .populate('refeicoes.alimentos.idAlimento')
            .populate('suplementacao.idSuplemento');

        return {
            dietas
        };
    }
}
