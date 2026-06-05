import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
// import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  create(createUserDto: CreateUserDto) {
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }

  findOneByEmailWithPassword(email: string) {
    return this.usersRepository.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        roles: true,
        isActive: true,
      },
    });
  }

  async activateUserByToken(token: string) {
    const result = await this.usersRepository.update(
      { verificationToken: token },
      { isActive: true, verificationToken: null },
    );
    return result.affected ?? 0;
  }

  async findByResetToken(token: string) {
    return this.usersRepository.findOneBy({ resetPasswordToken: token });
  }

  async updateResetPasswordToken(
    userId: string,
    token: string | null,
    expires: Date | null,
  ) {
    await this.usersRepository.update(
      { id: userId },
      {
        resetPasswordToken: token,
        resetPasswordExpires: expires,
      },
    );
  }

  async updatePassword(userId: string, passwordHash: string) {
    await this.usersRepository.update(
      { id: userId },
      {
        password: passwordHash,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    );
  }
}
