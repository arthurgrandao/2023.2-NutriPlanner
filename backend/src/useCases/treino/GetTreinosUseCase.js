import Treino from '#models/treinos.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class GetTreinosUseCase {
    async execute(idPaciente) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

        const data = await Treino.find({ 'idPaciente': idPaciente }, '_id dtEmissao').sort({ 'dtEmissao': -1 });
        return data;
    }
}
