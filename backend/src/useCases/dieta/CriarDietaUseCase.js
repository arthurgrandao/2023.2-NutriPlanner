import Dieta from '@/models/dietas.js';

export class CriarDietaUseCase {
    async execute(idPaciente, dietaData) {
        const newDieta = await Dieta.create({
            idPaciente: idPaciente,
            ...dietaData
        });

        return {
            newDieta
        };
    }
}
