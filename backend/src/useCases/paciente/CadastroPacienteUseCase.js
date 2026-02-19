import Paciente from '@/models/pacientes.js';

export class CadastroPacienteUseCase {
    async execute(pacienteData) {
        try {
            // Criar apenas o Paciente
            const novoPaciente = await Paciente.create(pacienteData);

            return novoPaciente;
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = 400;
            throw error;
        }
    }
}
