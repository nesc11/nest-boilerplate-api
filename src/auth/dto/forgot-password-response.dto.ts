export class ForgotPasswordResponseDto {
  /**
   * Status message indicating the recovery process has started
   * @example "If the email exists in our system, you will receive a password reset link shortly."
   */
  message: string;
}
