import diacritic from 'diacritic';
import Paciente from '@/models/pacientes.js';

export class BuscarPacientesUseCase {
    async execute(nome = '') {
        let nomeBusca;
        
        if(!nome)
            nomeBusca = "";
        else
            nomeBusca = diacritic.clean(nome.replace(/-/g, ' ')).toLowerCase();

        const data = await Paciente.find({}, 'nome dtNascimento ativo').sort({ nome: 1 });

        const result = data.filter(paciente => diacritic.clean(paciente.nome).toLowerCase().includes(nomeBusca));

        return result;
    }
}
