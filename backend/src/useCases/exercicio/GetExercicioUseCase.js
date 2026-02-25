import Exercicio from '#models/exercicios.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class GetExercicioUseCase {
    async execute(idExercicio) {
        const exercicio = await Exercicio.findById(idExercicio);

        if (!exercicio) {
            throw new NotFoundError('Exercício não encontrado!');
        }

        return exercicio;
    }
}
