// src/auth/dto/login-response.dto.ts
export class LoginResponseDto {
  /**
   * JWT Access Token for authenticating subsequent requests
   * @example "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   */
  accessToken: string;
}
