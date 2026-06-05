import { applyDecorators } from '@nestjs/common';
import {
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiUnauthorizedResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
} from '@nestjs/swagger';
import { RegisterResponseDto } from '../dto/register-response.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { VerifyEmailResponseDto } from '../dto/verify-email-response.dto';
import { ProfileResponseDto } from '../dto/profile-response.dto';
import { ResetPasswordResponseDto } from '../dto/reset-password-response.dto';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';

export function ApiRegisterDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Register a new user account' }),

    ApiCreatedResponse({
      description: 'User successfully created. Verification email sent.',
      type: RegisterResponseDto,
    }),

    ApiBadRequestResponse({
      description: 'Bad Request: Validation failed for input fields.',
    }),

    ApiConflictResponse({
      description: 'Conflict: The email address is already registered.',
    }),
  );
}

export function ApiLoginDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Authenticate user and return JWT' }),

    ApiOkResponse({
      description: 'Login successful. Returns the access token.',
      type: LoginResponseDto,
    }),

    ApiBadRequestResponse({
      description: 'Bad Request: Invalid payload structure.',
    }),

    ApiUnauthorizedResponse({
      description: 'Unauthorized: Invalid credentials or inactive account.',
    }),
  );
}

export function ApiVerifyEmailDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Verify user email using a token' }),
    ApiOkResponse({
      description: 'Email verified successfully.',
      type: VerifyEmailResponseDto,
    }),
    ApiBadRequestResponse({
      description: 'Bad Request: Invalid or already used verification token.',
    }),
  );
}

export function ApiProfileDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Get current authenticated user profile' }),
    ApiBearerAuth(),
    ApiOkResponse({
      description: 'Profile retrieved successfully.',
      type: ProfileResponseDto,
    }),
    ApiUnauthorizedResponse({
      description: 'Unauthorized: Missing or invalid JWT access token.',
    }),
    ApiForbiddenResponse({
      description:
        'Forbidden: User does not have the necessary roles (e.g., Admin) to access this profile.',
    }),
  );
}

export function ApiForgotPasswordDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Request a password reset link' }),
    ApiOkResponse({
      description:
        'Inbound request processed. If the email exists, a security link has been dispatched.',
      type: ForgotPasswordDto,
    }),
    ApiBadRequestResponse({
      description: 'Bad Request: Validation failed for email field.',
    }),
  );
}

export function ApiResetPasswordDocs() {
  return applyDecorators(
    ApiOperation({ summary: 'Reset password using a secure token' }),
    ApiOkResponse({
      description: 'Password updated successfully.',
      type: ResetPasswordResponseDto,
    }),
    ApiBadRequestResponse({
      description:
        'Bad Request: Token is invalid, expired, or fields do not meet validation criteria.',
    }),
  );
}
