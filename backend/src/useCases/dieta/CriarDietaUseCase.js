import Dieta from '#models/dietas.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class CriarDietaUseCase {
    async execute(idPaciente, dietaData) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

        const newDieta = await Dieta.create({
            idPaciente: idPaciente,
            ...dietaData
        });

        return {
            newDieta
        };
    }
}
