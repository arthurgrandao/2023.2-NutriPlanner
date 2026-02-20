import Treino from '#models/treinos.js';

export class EditarTreinoUseCase {
    async execute(idPaciente, idTreino, updateData) {
        const data = await Treino.findOneAndUpdate(
            { '_id': idTreino, 'idPaciente': idPaciente },
            updateData,
            { new: true }
        ).populate('sessoes.exercicios.idExercicio');

        return data;
    }
}
