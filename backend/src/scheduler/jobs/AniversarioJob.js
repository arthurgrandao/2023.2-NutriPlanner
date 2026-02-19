import { EnviarEmailAniversarioUseCase } from '@/useCases/email/EnviarEmailAniversarioUseCase.js';

export async function aniversarioJob() {
    try {
        console.log('Running birthday email job...');
        const useCase = new EnviarEmailAniversarioUseCase();
        const resultado = await useCase.execute();
        console.log(`Sent: ${resultado.enviados}, Failed: ${resultado.falhas}`);
    } catch (erro) {
        console.error('Error in birthday job:', erro.message);
    }
}
