import Paciente from '@/models/pacientes.js';

export class BuscaAniversariantesUseCase {
    async execute() {
        const dataAtual = new Date();
        const dataDaquiQuinzeDias = new Date(new Date().setDate(dataAtual.getDate() + 15));

        const aniversariantes = await Paciente.find({
            $expr: {
                $and: [
                    { $gte: [{ $dayOfMonth: "$dtNascimento" }, { $dayOfMonth: dataAtual }] },
                    { $gte: [{ $month: "$dtNascimento" }, { $month: dataAtual }] },
                    { $lte: [{ $dayOfMonth: "$dtNascimento" }, { $dayOfMonth: dataDaquiQuinzeDias }] },
                    { $lte: [{ $month: "$dtNascimento" }, { $month: dataDaquiQuinzeDias }] },
                ]
            }
        }).sort({ dtNascimento: 1});

        return { 
            aniversariantes: aniversariantes,
        };
    }
}
