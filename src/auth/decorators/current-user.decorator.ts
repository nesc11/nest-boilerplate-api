import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';
import { type Request } from 'express';
import { ActiveUser } from '../interfaces/active-user.interface';

export interface RequestWithUser extends Request {
  user: ActiveUser;
}

export const CurrentUser = createParamDecorator(
  (data: keyof ActiveUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;
    if (!user) {
      throw new InternalServerErrorException(
        'User not found (request) - Check your AuthGuard',
      );
    }
    return data ? user[data] : user;
  },
);
