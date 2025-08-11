import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string, html?: string) {
    try {
      const info = await transporter.sendMail({
        from: process.env.SMTP_FROM_EMAIL,
        to,
        subject,
        text,
        html
      });
      Logger.info(`Email sent: ${info.messageId}`);
      return info;
    } catch (error) {
      Logger.error('Failed to send email:', error);
      throw new Error('Failed to send email');
    }
  }
}
