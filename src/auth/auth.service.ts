import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UsersService } from 'src/users/users.service';
import { type Configuration } from 'src/config/configuration';
import { type JwtPayload } from './interfaces/jwt-payload.interface';
import { MailService } from 'src/mail/mail.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import * as crypto from 'node:crypto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private mailService: MailService,
    private configService: ConfigService<Configuration>,
  ) {}

  async register(registerDto: RegisterDto) {
    const verificationToken = crypto.randomUUID();
    const newUser = await this.usersService.create({
      ...registerDto,
      password: await bcrypt.hash(registerDto.password, 10),
      verificationToken,
    });
    await this.sendVerificationEmail(newUser.email, verificationToken);
    return {
      message:
        'Registration successful. Please check your email to verify your account.',
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findOneByEmailWithPassword(
      loginDto.email,
    );
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException(
        'Please check your email address before logging in.',
      );
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  private async sendVerificationEmail(email: string, token: string) {
    const frontendUrl = this.configService.getOrThrow('frotend.url', {
      infer: true,
    });
    const url = `${frontendUrl}/verify-email?token=${token}`;

    const subject = 'Confirm your email Address';
    const html = `
      <h3>Hello! Welcome</h3>
      <p>To activate your account, please click the link below:</p>
      <a href="${url}" style="padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">Confirm my account</a>
      <p>If the button doesn't work, copy and paste this link into your browser:</p>
      <p>${url}</p>
    `;

    await this.mailService.sendEmail(email, subject, html);
  }

  async verifyEmail(token: string) {
    const affectedRows = await this.usersService.activateUserByToken(token);
    if (affectedRows === 0) {
      throw new BadRequestException(
        'The verification token is invalid or has already been used.',
      );
    }
    return { message: 'Your account has been successfully verified!' };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const user = await this.usersService.findOneByEmailWithPassword(
      forgotPasswordDto.email,
    );

    const message =
      'If the email address exists in our system, you will receive a link to reset your password.';

    if (!user) {
      return { message };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 5);

    await this.usersService.updateResetPasswordToken(
      user.id,
      resetToken,
      expires,
    );

    const frontendUrl = this.configService.getOrThrow('frotend.url', {
      infer: true,
    });
    const resetLink = `${frontendUrl}/reset-password?token=${resetToken}`;
    const htmlContent = `
      <h1>Reset Password</h1>
      <p>You have requested to reset your password for your account.</p>
      <p>Click the following link to continue (this link expires in 5 minutes):</p>
      <a href="${resetLink}">${resetLink}</a>
    `;

    await this.mailService.sendEmail(user.email, 'Reset Password', htmlContent);

    return { message };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const user = await this.usersService.findByResetToken(
      resetPasswordDto.token,
    );

    if (!user) {
      throw new BadRequestException(
        'The recovery token is invalid or has already been used.',
      );
    }

    if (user.resetPasswordExpires && new Date() > user.resetPasswordExpires) {
      await this.usersService.updateResetPasswordToken(user.id, null, null);
      throw new BadRequestException(
        'Your recovery token has expired. Please request a new one.',
      );
    }

    const hashedPassword = await bcrypt.hash(resetPasswordDto.newPassword, 10);

    await this.usersService.updatePassword(user.id, hashedPassword);

    return {
      message: 'Your password has been successfully reset. You can now log in.',
    };
  }
}
