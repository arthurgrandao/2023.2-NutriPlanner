import { EnviarEmailAvisoUseCase } from '#useCases/email/EnviarEmailAvisoUseCase.js';
import { EnviarEmailTreinoUseCase } from '#useCases/email/EnviarEmailTreinoUseCase.js';
import { EnviarEmailDietaUseCase } from '#useCases/email/EnviarEmailDietaUseCase.js';

const enviarEmailAvisoUseCase = new EnviarEmailAvisoUseCase();
const enviarEmailTreinoUseCase = new EnviarEmailTreinoUseCase();
const enviarEmailDietaUseCase = new EnviarEmailDietaUseCase();

/**
 * Enviar email de aviso (apenas mensagem)
 * Body: { assunto, mensagem, idsPacientes?: string[] }
 */
export const enviarAviso = async (req, res) => {
    try {
        const { assunto, mensagem, idsPacientes } = req.body;

        if (!assunto || !mensagem) {
            return res.status(400).json({
                status: "falha",
                message: "Assunto e mensagem sao obrigatorios"
            });
        }

        const data = await enviarEmailAvisoUseCase.execute(
            assunto,
            mensagem,
            idsPacientes || []
        );

        res.status(200).json({
            status: "sucesso",
            message: `Emails enviados: ${data.enviados}/${data.total}`,
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

/**
 * Enviar email com PDF de treino
 * Params: idPaciente, idTreino
 */
export const enviarTreino = async (req, res) => {
    try {
        const { idPaciente, idTreino } = req.params;

        const data = await enviarEmailTreinoUseCase.execute(idPaciente, idTreino);

        res.status(200).json({
            status: "sucesso",
            message: "Email com treino enviado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

/**
 * Enviar email com PDF de dieta
 * Params: idPaciente, idDieta
 */
export const enviarDieta = async (req, res) => {
    try {
        const { idPaciente, idDieta } = req.params;

        const data = await enviarEmailDietaUseCase.execute(idPaciente, idDieta);

        res.status(200).json({
            status: "sucesso",
            message: "Email com dieta enviado com sucesso",
            data
        });
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};
