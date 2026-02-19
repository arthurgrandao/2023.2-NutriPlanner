import Medida from '@/models/medidas.js';

export class DeletarMedidaUseCase {
    async execute(idMedida) {
        try {
            const medida = await Medida.findById(idMedida);
            
            if (!medida) {
                const error = new Error('Medida não encontrada!');
                error.statusCode = 404;
                throw error;
            }

            await Medida.findByIdAndDelete(idMedida);

            return { mensagem: 'Medida deletada com sucesso!' };
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = err.statusCode || 400;
            throw error;
        }
    }
}
