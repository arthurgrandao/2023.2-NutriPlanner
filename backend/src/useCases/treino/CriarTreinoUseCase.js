import Treino from '#models/treinos.js';

export class CriarTreinoUseCase {
    async execute(idPaciente, treinoData) {
        const newTreino = await Treino.create({
            idPaciente: idPaciente,
            ...treinoData
        });

        await newTreino.populate('sessoes.exercicios.idExercicio');

        return {
            newTreino
        };
    }
}
