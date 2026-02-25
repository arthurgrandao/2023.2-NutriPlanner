import Exercicio from '#models/exercicios.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class DeletarExercicioUseCase {
    async execute(idExercicio) {
        const exercicio = await Exercicio.findByIdAndDelete(idExercicio);

        if (!exercicio) {
            throw new NotFoundError('Exercício não encontrado!');
        }

        return exercicio;
    }
}
