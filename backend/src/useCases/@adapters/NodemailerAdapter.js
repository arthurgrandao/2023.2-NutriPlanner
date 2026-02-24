import nodemailer from 'nodemailer';
import { IEmailAdapter } from './IEmailAdapter.js';
import dotenv from 'dotenv';

dotenv.config();

export class NodemailerAdapter extends IEmailAdapter {
    constructor() {
        super();
        this.transporter = nodemailer.createTransport({
            host: process.env.NODE_ENV === 'production' ? process.env.MAILTRAP_HOST || 'live.smtp.mailtrap.io' : 'sandbox.smtp.mailtrap.io',
            port: process.env.MAILTRAP_PORT || 587,
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASSWORD
            }
        });
    }

    getDefaultFrom() {
        const name = process.env.SENDER_NAME || 'Leonardo de Lima';
        const email = process.env.SENDER_EMAIL || 'noreply@nutriplanner.com';
        return `"${name}" <${email}>`;
    }

    async enviarEmail({ from, to, subject, html, attachments, icalEvent }) {
        const mailOptions = {
            from: from || this.getDefaultFrom(),
            to,
            subject,
            html,
            attachments,
            icalEvent: icalEvent || undefined
        };

        const resultado = await this.transporter.sendMail(mailOptions);

        return {
            sucesso: true,
            messageId: resultado.messageId
        };
    }
}
