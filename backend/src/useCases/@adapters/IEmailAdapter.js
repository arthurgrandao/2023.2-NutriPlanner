export class IEmailAdapter {
    async enviarEmail({ from, to, subject, html, attachments, icalEvent }) {
        throw new Error('Método enviarEmail() deve ser implementado');
    }

    getDefaultFrom() {
        throw new Error('Método getDefaultFrom() deve ser implementado');
    }
}
