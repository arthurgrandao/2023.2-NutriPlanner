import { GerarPDFTreinoUseCase } from '#useCases/pdf/GerarPDFTreinoUseCase.js';
import { GerarPDFDietaUseCase } from '#useCases/pdf/GerarPDFDietaUseCase.js';
import Treino from '#models/treinos.js';
import Dieta from '#models/dietas.js';
import Paciente from '#models/pacientes.js';

const gerarPDFTreinoUseCase = new GerarPDFTreinoUseCase();
const gerarPDFDietaUseCase = new GerarPDFDietaUseCase();

/**
 * Gerar e baixar PDF de treino
 * GET /pdf/treino/:idPaciente/:idTreino
 */
export const downloadPDFTreino = async (req, res) => {
    try {
        const { idPaciente, idTreino } = req.params;

        const treino = await Treino.findOne({ _id: idTreino, idPaciente })
            .populate('sessoes.exercicios.idExercicio');
        if (!treino) {
            return res.status(404).json({
                status: "falha",
                message: "Treino nao encontrado"
            });
        }

        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            return res.status(404).json({
                status: "falha",
                message: "Paciente nao encontrado"
            });
        }

        const resultado = await gerarPDFTreinoUseCase.execute(treino, paciente);

        if (!resultado.sucesso) {
            return res.status(500).json({
                status: "falha",
                message: "Erro ao gerar PDF de treino"
            });
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${resultado.nome}"`);
        res.send(resultado.pdf);
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};

/**
 * Gerar e baixar PDF de dieta
 * GET /pdf/dieta/:idPaciente/:idDieta
 */
export const downloadPDFDieta = async (req, res) => {
    try {
        const { idPaciente, idDieta } = req.params;

        const dieta = await Dieta.findOne({ _id: idDieta, idPaciente })
            .populate('vegetaisSugeridos')
            .populate('refeicoes.alimentos.idAlimento')
            .populate('suplementacao.idSuplemento');

        if (!dieta) {
            return res.status(404).json({
                status: "falha",
                message: "Dieta nao encontrada"
            });
        }

        const paciente = await Paciente.findById(idPaciente);
        if (!paciente) {
            return res.status(404).json({
                status: "falha",
                message: "Paciente nao encontrado"
            });
        }

        const resultado = await gerarPDFDietaUseCase.execute(dieta, paciente);

        if (!resultado.sucesso) {
            return res.status(500).json({
                status: "falha",
                message: "Erro ao gerar PDF de dieta"
            });
        }

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${resultado.nome}"`);
        res.send(resultado.pdf);
    } catch (err) {
        const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
        res.status(statusCode).json({
            status: "falha",
            message: err.message
        });
    }
};
