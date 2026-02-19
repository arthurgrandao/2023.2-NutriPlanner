import Dieta from '@/models/dietas.js';

export class GetDietaUseCase {
    async execute(idPaciente, idDieta) {
        const dieta = await Dieta.findOne({ _id: idDieta, idPaciente })
            .populate('vegetaisSugeridos')
            .populate('refeicoes.alimentos.idAlimento')
            .populate('suplementacao.idSuplemento');

        if (!dieta) {
            const error = new Error('Dieta nao encontrada');
            error.statusCode = 404;
            throw error;
        }

        return {
            dieta
        };
    }
}
