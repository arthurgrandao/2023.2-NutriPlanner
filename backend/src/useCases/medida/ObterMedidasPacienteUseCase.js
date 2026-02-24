import Medida from '#models/medidas.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class ObterMedidasPacienteUseCase {
    async execute(idPaciente) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

        const medidas = await Medida.find({ idPaciente }).sort({ dtEmissao: -1 });

        return medidas;
    }
}
