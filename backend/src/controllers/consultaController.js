import { AgendarConsultaUseCase } from '@/useCases/consulta/AgendarConsultaUseCase.js';
import { ReagendarConsultaUseCase } from '@/useCases/consulta/ReagendarConsultaUseCase.js';

const agendarConsultaUseCase = new AgendarConsultaUseCase();
const reagendarConsultaUseCase = new ReagendarConsultaUseCase();

export const agendarConsulta = async (req, res) => {
  try {
    const { idPaciente } = req.params;
    const { dtConsulta, local } = req.body;
    
    const data = await agendarConsultaUseCase.execute(idPaciente, dtConsulta, local);
    
    return res.status(201).json({
      status: 'sucesso',
      message: 'Consulta marcada com sucesso!',
      data
    });
  } catch (err) {
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
      status: 'falha',
      message: err.message
    });
  }
};

export const reagendarConsulta = async (req, res) => {
  try {
    const { idPaciente, idConsulta } = req.params;
    const { dtConsulta, local } = req.body;
    
    const data = await reagendarConsultaUseCase.execute(idPaciente, idConsulta, dtConsulta, local);
    
    return res.status(200).json({
      status: 'sucesso',
      message: 'Consulta reagendada com sucesso!',
      data
    });
  } catch (err) {
    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
      status: 'falha',
      message: err.message
    });
  }
};
