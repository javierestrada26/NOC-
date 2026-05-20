import nodemailer from 'nodemailer';
import { envs } from '../../config/plugins/envs.plugin';
import { LogRepository } from '../../domain/repository/log.repository';
import { LogEntity, LogSeverityLevel } from '../../domain/entities/log.entity';



interface SendMailOptions {
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachments?: Attachment[];
}

interface Attachment {
    filename: string;
    path: string;
}

export class EmailService {

    private transporter?: nodemailer.Transporter;

    private getTransporter(): nodemailer.Transporter {
        const { MAILER_SERVICE, MAILER_EMAIL, MAILER_SECRET_KEY } = envs;

        if (!MAILER_SERVICE || !MAILER_EMAIL || !MAILER_SECRET_KEY) {
            throw new Error(
                'Email no configurado. Define MAILER_SERVICE, MAILER_EMAIL y MAILER_SECRET_KEY en .env'
            );
        }

        this.transporter ??= nodemailer.createTransport({
            service: MAILER_SERVICE,
            auth: {
                user: MAILER_EMAIL,
                pass: MAILER_SECRET_KEY,
            },
            tls: {
                rejectUnauthorized: false,
            },
        });

        return this.transporter;
    }

    constructor(){}


    async sendMail(options: SendMailOptions): Promise<boolean> {

        const { to, subject, htmlBody, attachments = []} = options;
        try {

            const sendInformation = await this.getTransporter().sendMail({
                from: envs.MAILER_EMAIL!,
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachments
            });

            //console.log(sendInformation);
            const log = new LogEntity({
                level:LogSeverityLevel.low,
                message:'Email sent',
                origin:'email.services.ts'
            });
            

            return true;
            
        } catch (error) {

            const log = new LogEntity({
                level:LogSeverityLevel.high,
                message:'Email not sent',
                origin:'email.services.ts'
            });
            

            console.log('Erro al enviar correo', error)

            return false;
        }
    }

    async sendEmailWithFileSystemLogs(to : string | string[]){
        const subject = 'Logs de servicios';
        const htmlBody = '<h1>Logs de servicios</h1><p>Adjunto encontrarás los logs de los servicios monitoreados.</p>';
        const attachments: Attachment[] = [
            {filename: 'logs-all.log', path: './logs/logs-all.log'},
            {filename: 'logs-high.log', path: './logs/logs-high.log'},
            { filename: 'logs-medium.log', path: './logs/logs-medium.log'},
        ];

        return await this.sendMail({
            to,
            subject,
            htmlBody,
            attachments
        })
    }


}