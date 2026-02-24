import { AgendarConsultaUseCase } from '#useCases/consulta/AgendarConsultaUseCase.js';
import { ReagendarConsultaUseCase } from '#useCases/consulta/ReagendarConsultaUseCase.js';
import { CancelarConsultaUseCase } from '#useCases/consulta/CancelarConsultaUseCase.js';

const agendarConsultaUseCase = new AgendarConsultaUseCase();
const reagendarConsultaUseCase = new ReagendarConsultaUseCase();
const cancelarConsultaUseCase = new CancelarConsultaUseCase();

export const agendarConsulta = async (req, res) => {
  try {
    const { idPaciente } = req.params;
    const { dtInicio, dtFim, local } = req.body;

    const data = await agendarConsultaUseCase.execute(idPaciente, dtInicio, dtFim, local);

    return res.status(201).json({
      status: 'sucesso',
      message: 'Consulta marcada com sucesso!',
      data
    });
  } catch (err) {
    const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
    return res.status(statusCode).json({
      status: 'falha',
      message: err.message
    });
  }
};

export const reagendarConsulta = async (req, res) => {
  try {
    const { idPaciente, idConsulta } = req.params;
    const { dtInicio, dtFim, local } = req.body;

    const data = await reagendarConsultaUseCase.execute(idPaciente, idConsulta, dtInicio, dtFim, local);

    return res.status(200).json({
      status: 'sucesso',
      message: 'Consulta reagendada com sucesso!',
      data
    });
  } catch (err) {
    const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
    return res.status(statusCode).json({
      status: 'falha',
      message: err.message
    });
  }
};

export const cancelarConsulta = async (req, res) => {
  try {
    const { idPaciente, idConsulta } = req.params;

    const data = await cancelarConsultaUseCase.execute(idPaciente, idConsulta);

    return res.status(200).json({
      status: 'sucesso',
      message: 'Consulta cancelada com sucesso!',
      data
    });
  } catch (err) {
    const statusCode = err.name === 'NotFoundError' ? 404 : err.name === 'ValidationError' ? 422 : 400;
    return res.status(statusCode).json({
      status: 'falha',
      message: err.message
    });
  }
};
