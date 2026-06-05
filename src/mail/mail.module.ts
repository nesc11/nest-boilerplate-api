import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Configuration } from 'src/config/configuration';

@Module({
  imports: [
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Configuration>) => ({
        transport: {
          host: configService.get('mail.host', { infer: true }),
          port: configService.get('mail.port', { infer: true }),
          auth: {
            user: configService.get('mail.user', { infer: true }),
            pass: configService.get('mail.pass', { infer: true }),
          },
          secure: configService.get('mail.secure', { infer: true }),
        },
        defaults: {
          from: configService.get('mail.from', { infer: true }),
        },
      }),
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
