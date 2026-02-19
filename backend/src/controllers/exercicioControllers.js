import { GetExerciciosUseCase } from '@/useCases/exercicio/GetExerciciosUseCase.js';

const getExerciciosUseCase = new GetExerciciosUseCase();

// Busca exercicios
export const getExercicios = async (req, res) => {
    try {
        const data = await getExerciciosUseCase.execute();

        res.status(200).json({
            status: "sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.statusCode || 500;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
}
