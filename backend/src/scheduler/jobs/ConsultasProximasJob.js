import Consulta from '#models/consultas.js';
import { EmailService } from '#services/EmailService.js';

export async function consultasProximasJob() {
    try {
        console.log('Running consultation reminder job...');
        
        const agora = new Date();
        const emTresDias = new Date(agora.getTime() + 3 * 24 * 60 * 60 * 1000);

        const consultasProximas = await Consulta.find({
            dtConsulta: {
                $gte: agora,
                $lte: emTresDias
            },
            lembradoEnviado: false
        }).populate('idPaciente', 'nome email');

        if (consultasProximas.length === 0) {
            console.log('No upcoming consultations to remind');
            return;
        }

        let lembretesEnviados = 0;
        const emailService = new EmailService();

        for (const consulta of consultasProximas) {
            try {
                const paciente = consulta.idPaciente;
                
                // TODO: Implement enviarLembrete method in EmailService
                await emailService.enviarLembrete(paciente, consulta);
                
                consulta.lembradoEnviado = true;
                await consulta.save();
                lembretesEnviados++;
            } catch (erro) {
                console.error(`Error sending reminder to ${paciente.nome}:`, erro.message);
            }
        }

        console.log(`Sent ${lembretesEnviados} consultation reminders`);
    } catch (erro) {
        console.error('Error in consultation reminder job:', erro.message);
    }
}
