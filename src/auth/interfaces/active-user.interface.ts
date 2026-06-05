import { Role } from 'src/users/entities/user.entity';

export interface ActiveUser {
  id: string;
  email: string;
  roles: Role[];
}
