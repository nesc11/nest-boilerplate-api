export class CreateUserDto {
  email: string;
  password: string;
  fullName?: string;
  verificationToken?: string;
  isActive?: boolean;
}
