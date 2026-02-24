import Exercicio from '#models/exercicios.js';

export class CriarExercicioUseCase {
    async execute(exercicioData) {
        const novoExercicio = await Exercicio.create(exercicioData);
        return novoExercicio;
    }
}
