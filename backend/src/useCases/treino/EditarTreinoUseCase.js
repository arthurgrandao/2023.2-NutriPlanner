import Treino from '#models/treinos.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class EditarTreinoUseCase {
    async execute(idPaciente, idTreino, updateData) {
        delete updateData.idPaciente;
        delete updateData.dtEmissao;

        const data = await Treino.findOneAndUpdate(
            { '_id': idTreino, 'idPaciente': idPaciente },
            updateData,
            { new: true, runValidators: true }
        ).populate('sessoes.exercicios.idExercicio');

        if (!data) {
            throw new NotFoundError('Treino não encontrado!');
        }

        return data;
    }
}
