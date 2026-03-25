import nodemailer from 'nodemailer';
import { getLogger } from '../utils/logger.js';

const log = getLogger('email-service');

export class EmailService {
  private transporter: nodemailer.Transporter | null = null;
  private isConfigured = false;

  constructor() {
    this.initTransporter();
  }

  private initTransporter() {
    const host = process.env['SMTP_HOST'];
    const port = parseInt(process.env['SMTP_PORT'] || '587', 10);
    const user = process.env['SMTP_USER'];
    const pass = process.env['SMTP_PASS'];

    if (host && user && pass) {
      this.transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465, // true for 465, false for other ports
        auth: { user, pass },
      });
      this.isConfigured = true;
      log.info('SMTP Transporter configured successfully');
    } else {
      log.warn('SMTP credentials missing from environment. Emails will be logged to console instead of sent.');
    }
  }

  async sendStage2Link(to: string, stage2Token: string): Promise<void> {
    const frontendUrl = process.env['FRONTEND_URL'] || 'http://localhost:5173';
    const link = `${frontendUrl}/register/stage2?token=${stage2Token}`;

    const subject = 'DAILY Agent Directory - Your Stage 2 Registration Link';
    const text = `Congratulations! Your initial application has been pre-approved.\n\nPlease complete your registration by following this link:\n${link}\n\nThis link will expire in 72 hours.`;

    await this.sendEmail(to, subject, text);
  }

  async sendDocumentExpiryWarning(to: string, docType: string, daysLeft: number): Promise<void> {
    const humanReadableType = docType.replace('_', ' ').toUpperCase();
    const subject = `ACTION REQUIRED: Your ${humanReadableType} expires in ${daysLeft} days`;
    const text = `Hello,\n\nYour ${humanReadableType} document on the DAILY Agent Directory is set to expire in ${daysLeft} days.\n\nPlease log in to your dashboard and upload a replacement document to avoid service interruption.\n\nThank you,\nDAILY Directory Admin`;

    await this.sendEmail(to, subject, text);
  }

  private async sendEmail(to: string, subject: string, text: string): Promise<void> {
    if (!this.isConfigured || !this.transporter) {
      log.info('MOCK EMAIL DISPATCH:', { to, subject, text });
      return;
    }

    try {
      await this.transporter.sendMail({
        from: `"DAILY Directory" <${process.env['SMTP_FROM'] || process.env['SMTP_USER']}>`,
        to,
        subject,
        text,
      });
      log.info('Email sent successfully', { to, subject });
    } catch (error) {
      log.error('Failed to send email', { to, subject, error: (error as Error).message });
      throw new Error('Email dispatch failed');
    }
  }
}

export const emailService = new EmailService();
