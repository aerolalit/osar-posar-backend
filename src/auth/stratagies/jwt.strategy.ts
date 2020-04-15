import { UserTokenInterface } from './../../../dist/auth/auth/interfaces/user-token.interface.d';
import { UserController } from './../../users/controllers/user.controller';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      ignoreExpiration: false,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('JWT_SECRET_TOKEN'),
    });
  }

  public async validate(payload: { user: UserTokenInterface }): Promise<any> {
    return payload.user;
  }
}
