import { AccessTokenPayload } from '../dtos';
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { plainToClass } from 'class-transformer';

export const User: any = createParamDecorator(
  (data: any, ctx: ExecutionContext): any => {
    const request: any = ctx.switchToHttp().getRequest();

    return request.user ? plainToClass(AccessTokenPayload, request.user) : null;
  },
);
