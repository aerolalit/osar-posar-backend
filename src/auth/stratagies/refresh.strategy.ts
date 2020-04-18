import { INVALID_TOKEN } from './../constants/message';
import { RefreshTokenSchemaName } from './../schemas/refresh-token.schema';
import { ConfigService } from '@nestjs/config';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RefreshTokenPayloadInterface } from '../interfaces';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RefreshTokenModel } from '../models';

@Injectable()
export class RefreshStrategy extends PassportStrategy(Strategy, 'refresh') {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(RefreshTokenSchemaName)
    private readonly refreshTokenModel: Model<RefreshTokenModel>,
  ) {
    super({
      ignoreExpiration: false,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('JWT_SECRET_TOKEN'),
    });
  }

  public async validate(payload: {
    payload: RefreshTokenPayloadInterface;
  }): Promise<RefreshTokenPayloadInterface> {
    if (!payload.payload.tokenId) {
      throw new UnauthorizedException(INVALID_TOKEN);
    }

    const token: RefreshTokenModel = await this.refreshTokenModel.findOne({
      _id: payload.payload.tokenId,
    });

    if (!token) {
      throw new UnauthorizedException(INVALID_TOKEN);
    }

    return payload.payload;
  }
}
