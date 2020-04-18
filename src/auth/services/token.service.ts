import {
  DEFAULT_JWT_EXPIRES_IN,
  DEFAULT_JWT_REFRESH_TOKEN_EXPIRES_IN,
} from '../constants/jwt.constants';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable, ForbiddenException } from '@nestjs/common';
import { Model } from 'mongoose';
import { TokenGenerationService } from './token-generation.service';
import {
  RequestFingerPrintInterface,
  TokenResultInterface,
  AccessTokenResultInterface,
} from '../interfaces';
import { RefreshTokenModel, UserTokenModel } from '../models';
import { UserModel } from '../../users/models';
import { RefreshTokenSchemaName } from '../schemas';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TokenService {
  constructor(
    @InjectModel(RefreshTokenSchemaName)
    private readonly refreshTokenModel: Model<RefreshTokenModel>,
    private readonly tokenGenerationService: TokenGenerationService,
    private readonly configService: ConfigService,
  ) {}

  public async findOneById(tokenId: string): Promise<RefreshTokenModel> {
    return this.refreshTokenModel.findById(tokenId);
  }

  public async issueToken(
    user: UserModel,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    return this.issueTokenFromModel(
      UserTokenModel.fromUser(user),
      parsedRequest,
    );
  }

  public async refreshToken(
    user: UserModel,
    tokenEntity: RefreshTokenModel,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<AccessTokenResultInterface> {
    if (!tokenEntity.isValid(parsedRequest.userAgent)) {
      await tokenEntity.invalidateRelated();
      throw new ForbiddenException(
        `Caution! Invalid refresh token received! Will invalidate all other refresh tokens.`,
      );
    }

    const userToken: UserTokenModel = UserTokenModel.fromUser(user);

    return this.tokenGenerationService.issueToken({
      accessToken: {
        expiresIn:
          this.configService.get<number>('JWT_EXPIRES_IN') ||
          DEFAULT_JWT_EXPIRES_IN,
        userModel: {
          ...userToken,
          hash: parsedRequest.userAgentHash,
        },
      },
    });
  }

  private async issueTokenFromModel(
    userToken: UserTokenModel,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    const refreshToken: RefreshTokenModel = await this.storeRefreshToken(
      userToken.id,
      parsedRequest,
    );

    return this.tokenGenerationService.issueToken({
      accessToken: {
        expiresIn:
          this.configService.get<number>('JWT_EXPIRES_IN') ||
          DEFAULT_JWT_EXPIRES_IN,
        userModel: {
          ...userToken,
          hash: parsedRequest.userAgentHash,
        },
      },
      refreshToken: {
        expiresIn:
          this.configService.get<number>('JWT_REFRESH_TOKEN_EXPIRES_IN') ||
          DEFAULT_JWT_REFRESH_TOKEN_EXPIRES_IN,
        payload: {
          firstName: userToken.firstName,
          lastName: userToken.lastName,
          mobileNumber: userToken.mobileNumber,
          tokenId: refreshToken.id,
          userId: userToken.id,
        },
      },
    });
  }

  private async storeRefreshToken(
    userId: string,
    request: RequestFingerPrintInterface,
  ): Promise<RefreshTokenModel> {
    return this.refreshTokenModel.create({
      ip: request.ipAddress,
      user: userId,
      userAgent: request.userAgent,
    });
  }
}
