import { IsNotEmpty, IsUUID } from 'class-validator';

export class VerifyEmailDto {
  @IsNotEmpty()
  @IsUUID('4')
  token: string;
}
