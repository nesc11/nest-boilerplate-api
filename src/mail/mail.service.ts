import { MailerService } from '@nestjs-modules/mailer';
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly mailerService: MailerService) {}

  async sendEmail(to: string, subject: string, html: string) {
    try {
      await this.mailerService.sendMail({ to, subject, html });
      this.logger.log(`Email sent to ${to}`);
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Error sending email to ${to}`, err.stack);

      throw new InternalServerErrorException(
        'We could not send the recovery email. Please try again later.',
      );
    }
  }
}
