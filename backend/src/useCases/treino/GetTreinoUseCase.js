import Treino from '#models/treinos.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class GetTreinoUseCase {
    async execute(idPaciente, idTreino) {
        const data = await Treino.findOne({ '_id': idTreino, 'idPaciente': idPaciente })
            .populate('sessoes.exercicios.idExercicio');

        if (!data) {
            throw new NotFoundError('Treino não encontrado!');
        }

        return data;
    }
}
