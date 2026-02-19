import Paciente from '@/models/pacientes.js';

export class BuscaQuantidadeUseCase {
    async execute() {
        const quantidadeTotal = await Paciente.countDocuments();
        const quantidadeAtivos = await Paciente.countDocuments({ativo: true});

        return { 
            Total: quantidadeTotal,
            Ativos: quantidadeAtivos,
            Inativos: quantidadeTotal - quantidadeAtivos
        };
    }
}
