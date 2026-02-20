import Treino from '#models/treinos.js';

export class GetTreinoUseCase {
    async execute(idPaciente, idTreino) {
        const data = await Treino.findOne({ '_id': idTreino, 'idPaciente': idPaciente })
            .populate('sessoes.exercicios.idExercicio');
        return data;
    }
}
