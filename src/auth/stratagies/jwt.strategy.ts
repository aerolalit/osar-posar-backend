import { AccessTokenPayload } from './../dtos';
import { plainToClass } from 'class-transformer';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserTokenInterface } from '../interfaces';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly configService: ConfigService) {
    super({
      ignoreExpiration: false,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('JWT_SECRET_TOKEN'),
    });
  }

  public async validate(payload: { user: UserTokenInterface }): Promise<any> {
    const plain: UserTokenInterface = payload.user;

    if (!payload.user) {
      throw new UnauthorizedException('Unauthorized');
    }

    return plainToClass(AccessTokenPayload, plain);
  }
}
