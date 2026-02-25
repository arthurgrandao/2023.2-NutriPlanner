import Exercicio from '#models/exercicios.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class EditarExercicioUseCase {
    async execute(idExercicio, updateData) {
        const exercicio = await Exercicio.findByIdAndUpdate(
            idExercicio,
            updateData,
            { new: true, runValidators: true }
        );

        if (!exercicio) {
            throw new NotFoundError('Exercício não encontrado!');
        }

        return exercicio;
    }
}
