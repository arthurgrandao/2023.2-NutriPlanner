import Medida from '#models/medidas.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class CriarMedidaUseCase {
    async execute(idPaciente, medidaData) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

        const novaMedida = await Medida.create({
            idPaciente,
            ...medidaData,
        });

        return novaMedida;
    }
}
