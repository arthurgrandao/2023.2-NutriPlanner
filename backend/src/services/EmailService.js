import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export class EmailService {
    constructor() {
        // Configurar MailTrap
        this.transporter = nodemailer.createTransport({
            host: process.env.MAILTRAP_HOST || 'live.smtp.mailtrap.io',
            port: process.env.MAILTRAP_PORT || 587,
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASSWORD
            }
        });
    }

    /**
     * Enviar email de aniversário
     * @param {Object} paciente - Dados do paciente
     * @param {string} paciente.nome - Nome do paciente
     * @param {string} paciente.email - Email do paciente
     * @param {string} paciente.sexo - Sexo do paciente
     */
    async enviarAniversario(paciente) {
        try {
            const primeiroNome = paciente.nome.split(' ')[0];
            const mailOptions = {
                from: `"${process.env.SENDER_NAME || 'Leonardo de Lima'}" <${process.env.SENDER_EMAIL || 'noreply@nutriplanner.com'}>`,
                to: paciente.email,
                subject: 'Feliz aniversário! 🎉',
                html: this.gerarHTMLAniversario(primeiroNome)
            };

            const resultado = await this.transporter.sendMail(mailOptions);
            
            console.log(`Email de aniversário enviado para ${paciente.nome} às ${new Date()}`);
            
            return {
                sucesso: true,
                messageId: resultado.messageId
            };
        } catch (error) {
            console.error(`Erro ao enviar email de aniversário para ${paciente.email}:`, error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Enviar email de agendamento de consulta
     */
    async enviarAgendamentoConsulta(paciente, consulta) {
        try {
            const dataFormatada = new Date(consulta.dtInicio).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: 'numeric'
            });

            const mailOptions = {
                from: `"${process.env.SENDER_NAME || 'Leonardo de Lima'}" <${process.env.SENDER_EMAIL || 'noreply@nutriplanner.com'}>`,
                to: paciente.email,
                subject: `Agendamento de Consulta Nutricional - ${dataFormatada}`,
                html: this.gerarHTMLAgendamentoConsulta(paciente.nome, dataFormatada, consulta.local),
                icalEvent: consulta.icalEvent || undefined
            };

            const resultado = await this.transporter.sendMail(mailOptions);
            
            console.log(`Email de agendamento enviado para ${paciente.nome}`);
            
            return {
                sucesso: true,
                messageId: resultado.messageId
            };
        } catch (error) {
            console.error(`Erro ao enviar email de agendamento para ${paciente.email}:`, error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Enviar email reagendamento de consulta
     */
    async enviarReagendamentoConsulta(paciente, consulta) {
        try {
            const dataFormatada = new Date(consulta.dtInicio).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: 'numeric'
            });

            const mailOptions = {
                from: `"${process.env.SENDER_NAME || 'Leonardo de Lima'}" <${process.env.SENDER_EMAIL || 'noreply@nutriplanner.com'}>`,
                to: paciente.email,
                subject: `Reagendamento de Consulta Nutricional - ${dataFormatada}`,
                html: this.gerarHTMLReagendamentoConsulta(paciente.nome, dataFormatada, consulta.local),
                icalEvent: consulta.icalEvent || undefined
            };

            const resultado = await this.transporter.sendMail(mailOptions);

            console.log(`Email de reagendamento enviado para ${paciente.nome}`);

            return {
                sucesso: true,
                messageId: resultado.messageId
            };
        } catch (error) {
            console.error(`Erro ao enviar email de reagendamento para ${paciente.email}:`, error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Enviar email cancelamento de consulta
     */
    async enviarCancelamentoConsulta(paciente, consulta) {
        try {
            const dataFormatada = new Date(consulta.dtInicio).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: 'numeric'
            });

            const mailOptions = {
                from: `"${process.env.SENDER_NAME || 'Leonardo de Lima'}" <${process.env.SENDER_EMAIL || 'noreply@nutriplanner.com'}>`,
                to: paciente.email,
                subject: `Cancelamento de Consulta Nutricional - ${dataFormatada}`,
                html: this.gerarHTMLCancelamentoConsulta(paciente.nome, dataFormatada, consulta.local),
                icalEvent: consulta.icalEvent || undefined
            };

            const resultado = await this.transporter.sendMail(mailOptions);

            console.log(`Email de cancelamento enviado para ${paciente.nome}`);

            return {
                sucesso: true,
                messageId: resultado.messageId
            };
        } catch (error) {
            console.error(`Erro ao enviar email de cancelamento para ${paciente.email}:`, error);
            return {
                sucesso: false,
                erro: error.message
            };
        }
    }

    /**
     * Enviar email de aviso com mensagem personalizada
     * @param {Object[]} destinatarios - Lista de pacientes destinatarios
     * @param {string} assunto - Assunto do email
     * @param {string} mensagem - Mensagem do aviso
     * @param {Object[]} [anexos] - Lista de anexos (opcional) [{filename, content}]
     */
    async enviarAviso(destinatarios, assunto, mensagem, anexos = []) {
        const resultados = [];
        let enviados = 0;
        let falhas = 0;

        for (const paciente of destinatarios) {
            try {
                const primeiroNome = paciente.nome.split(' ')[0];
                const mailOptions = {
                    from: `"${process.env.SENDER_NAME || 'Leonardo de Lima'}" <${process.env.SENDER_EMAIL || 'noreply@nutriplanner.com'}>`,
                    to: paciente.email,
                    subject: assunto,
                    html: this.gerarHTMLAviso(primeiroNome, assunto, mensagem)
                };

                if (anexos.length > 0) {
                    mailOptions.attachments = anexos.map(anexo => ({
                        filename: anexo.filename,
                        content: anexo.content
                    }));
                }

                const resultado = await this.transporter.sendMail(mailOptions);

                enviados++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'enviado',
                    messageId: resultado.messageId
                });
            } catch (error) {
                console.error(`Erro ao enviar email de aviso para ${paciente.email}:`, error);
                falhas++;
                resultados.push({
                    paciente: paciente.nome,
                    email: paciente.email,
                    status: 'erro',
                    erro: error.message
                });
            }
        }

        return {
            enviados,
            falhas,
            total: destinatarios.length,
            detalhes: resultados
        };
    }

    // =========== MÉTODOS PRIVADOS ===========
    gerarHTMLAviso(nome, assunto, mensagem) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .message { font-size: 16px; margin: 20px 0; color: #506175; white-space: pre-line; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${assunto}</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p class="message">${mensagem}</p>
            <div class="signature">
                <p>Atenciosamente,</p>
                <p><strong>${process.env.SENDER_NAME || 'Leonardo de Lima'}</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>NutriPlanner - Sistema de Nutrição</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLAniversario(nome) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .message { font-size: 16px; margin: 20px 0; color: #506175; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Feliz Aniversário! 🎉</h1>
        </div>
        <div class="content">
            <p>Bom dia ${nome},</p>
            <div class="emoji">🎂🎈🎁</div>
            <p class="message">Passando para felicitar por mais um ano de vida. Que você tenha um novo ciclo maravilhoso e alcance todos os seus objetivos.</p>
            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática.</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLAgendamentoConsulta(nome, data, local) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #76BFAC 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background: #f0f5f3; border-left: 4px solid #68a797; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .info-box strong { display: block; color: #68a797; margin-bottom: 5px; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Consulta Agendada! 📅</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Sua consulta nutricional foi agendada com sucesso. Segue os detalhes:</p>
            
            <div class="info-box">
                <strong>📅 Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>📍 Local:</strong> ${local}
            </div>
            <div class="info-box">
                <strong>⏱️ Duração:</strong> 50 minutos
            </div>
            
            <p>Caso queira que essa consulta conste na sua agenda, o arquivo .ics em anexo pode ser importado diretamente em sua agenda.</p>
            
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Qualquer dúvida ou necessidade de reagendamento, entre em contato conosco.
            </p>
            
            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática. Por favor, não responda.</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLReagendamentoConsulta(nome, data, local) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #68a797 0%, #1c9f7c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background: #f0f5f3; border-left: 4px solid #68a797; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .info-box strong { display: block; color: #68a797; margin-bottom: 5px; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Consulta Reagendada! 📅</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Sua consulta nutricional foi reagendada. Veja os novos detalhes:</p>
            
            <div class="info-box">
                <strong>📅 Nova Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>📍 Local:</strong> ${local}
            </div>
            <div class="info-box">
                <strong>⏱️ Duração:</strong> 50 minutos
            </div>
            
            <p>O arquivo atualizado em anexo pode ser importado em sua agenda.</p>
            
            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática. Por favor, não responda.</p>
        </div>
    </div>
</body>
</html>
        `;
    }

    gerarHTMLCancelamentoConsulta(nome, data, local) {
        return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #506175; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f5f5; border-radius: 8px; }
        .header { background: linear-gradient(135deg, #c0392b 0%, #e74c3c 100%); color: #FFFFFF; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #FFFFFF; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background: #fdf2f2; border-left: 4px solid #e74c3c; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .info-box strong { display: block; color: #c0392b; margin-bottom: 5px; }
        .signature { margin-top: 30px; color: #506175; font-size: 14px; }
        .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Consulta Cancelada</h1>
        </div>
        <div class="content">
            <p>Olá, ${nome}!</p>
            <p>Informamos que sua consulta nutricional foi cancelada. Seguem os detalhes da consulta cancelada:</p>

            <div class="info-box">
                <strong>📅 Data:</strong> ${data}
            </div>
            <div class="info-box">
                <strong>📍 Local:</strong> ${local}
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
                Caso deseje reagendar, entre em contato conosco.
            </p>

            <div class="signature">
                <p>Com carinho,</p>
                <p><strong>Leonardo de Lima</strong></p>
            </div>
        </div>
        <div class="footer">
            <p>Esta é uma mensagem automática. Por favor, não responda.</p>
        </div>
    </div>
</body>
</html>
        `;
    }
}
