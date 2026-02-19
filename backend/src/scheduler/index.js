import cron from 'node-cron';
import { aniversarioJob } from '@/scheduler/jobs/AniversarioJob.js';
import { consultasProximasJob } from '@/scheduler/jobs/ConsultasProximasJob.js';

// Job 1: Aniversários - 09:00 all days
cron.schedule('0 9 * * *', aniversarioJob);

// Job 2: Consultas Próximas - 16:00 all days
cron.schedule('0 16 * * *', consultasProximasJob);

export function inicializarScheduler() {
    console.log('Scheduler initialized');
    console.log('Job 1: Birthday emails at 09:00 daily');
    console.log('Job 2: Consultation reminders at 16:00 daily');
}
