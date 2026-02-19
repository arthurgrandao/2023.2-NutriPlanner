import Medida from '@/models/medidas.js';

export class ObterMedidaUseCase {
    async execute(idMedida) {
        try {
            const medida = await Medida.findById(idMedida);
            
            if (!medida) {
                const error = new Error('Medida não encontrada!');
                error.statusCode = 404;
                throw error;
            }

            return medida;
        } catch (err) {
            const error = new Error(err.message);
            error.statusCode = err.statusCode || 400;
            throw error;
        }
    }
}
