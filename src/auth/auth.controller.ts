import {
  Controller,
  Post,
  Body,
  Get,
  HttpCode,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { CurrentUser } from './decorators/current-user.decorator';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import {
  ApiRegisterDocs,
  ApiLoginDocs,
  ApiVerifyEmailDocs,
  ApiProfileDocs,
  ApiForgotPasswordDocs,
  ApiResetPasswordDocs,
} from './decorators/auth-swagger.decorator';
import { Roles } from './decorators/roles.decorator';
import { Role } from 'src/users/entities/user.entity';
import { type ActiveUser } from './interfaces/active-user.interface';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiRegisterDocs()
  @Public()
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @ApiLoginDocs()
  @HttpCode(HttpStatus.OK)
  @Public()
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @ApiVerifyEmailDocs()
  @Public()
  @Get('verify-email')
  verifyEmail(@Query() query: VerifyEmailDto) {
    return this.authService.verifyEmail(query.token);
  }

  @ApiProfileDocs()
  @Get('profile')
  @Roles(Role.USER)
  getProfile(@CurrentUser() user: ActiveUser) {
    return user;
  }

  @ApiForgotPasswordDocs()
  @HttpCode(HttpStatus.OK)
  @Public()
  @Post('forgot-password')
  forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto);
  }

  @ApiResetPasswordDocs()
  @HttpCode(HttpStatus.OK)
  @Public()
  @Post('reset-password')
  resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }
}
