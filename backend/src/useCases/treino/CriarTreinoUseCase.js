import Treino from '#models/treinos.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class CriarTreinoUseCase {
    async execute(idPaciente, treinoData) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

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
