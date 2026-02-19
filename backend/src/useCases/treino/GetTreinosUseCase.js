import Treino from '@/models/treinos.js';

export class GetTreinosUseCase {
    async execute(idPaciente) {
        const data = await Treino.find({ 'idPaciente': idPaciente }, '_id dtEmissao').sort({ 'dtEmissao': -1 });
        return data;
    }
}
