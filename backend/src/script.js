import enviaEmail from './enviarEmail.js';
import cron from 'node-cron';

// Função 'enviaEmail()' será executada todo dia às 9:00 da manhã.
cron.schedule('0 9 * * *', () => {
  enviaEmail();
});
