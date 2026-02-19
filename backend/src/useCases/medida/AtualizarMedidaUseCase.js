import Medida from '@/models/medidas.js';

export class AtualizarMedidaUseCase {
    async execute(idMedida, atualizacoes) {
        try {
            const medida = await Medida.findById(idMedida);
            
            if (!medida) {
                const error = new Error('Medida não encontrada!');
                error.statusCode = 404;
                throw error;
            }

            // Não permitir atualização de idPaciente e dtEmissao
            delete atualizacoes.idPaciente;
            delete atualizacoes.dtEmissao;

            const medidaAtualizada = await Medida.findByIdAndUpdate(
                idMedida,
                atualizacoes,
                { new: true, runValidators: true }
            );

            return medidaAtualizada;
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = err.statusCode || 400;
            throw error;
        }
    }
}
