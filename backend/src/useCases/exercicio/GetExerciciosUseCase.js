import Exercicio from '@/models/exercicios.js';

export class GetExerciciosUseCase {
    async execute() {
        const data = await Exercicio.find(null, 'nome').sort({ 'nome': 1 });
        return data;
    }
}
