import Dieta from '#models/dietas.js';
import Paciente from '#models/pacientes.js';
import { NotFoundError } from '#useCases/@errors/NotFoundError.js';

export class GetDietasUseCase {
    async execute(idPaciente) {
        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            throw new NotFoundError('Paciente não encontrado!');
        }

        const dietas = await Dieta.find({ idPaciente })
            .populate('vegetaisSugeridos')
            .populate('refeicoes.alimentos.idAlimento')
            .populate('suplementacao.idSuplemento');

        return {
            dietas
        };
    }
}
