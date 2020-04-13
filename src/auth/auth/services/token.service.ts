import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { TokenGenerationService } from './token-generation.service';
import { RequestFingerPrintInterface } from './../interfaces';
import { RefreshTokenModel, UserTokenModel } from '../model';
import { TokenResultInterface } from '../interfaces';
import { UserModel } from './../../users/models';
import { RefreshTokenSchemaName } from '../schemas/refresh-token.schema';

@Injectable()
export class TokenService {
  constructor(
    @InjectModel(RefreshTokenSchemaName)
    private readonly refreshTokenModel: Model<RefreshTokenModel>,
    private readonly tokenGenerationService: TokenGenerationService,
  ) {}

  public async issueToken(
    user: UserModel,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    return this.issueTokenFromModel(
      UserTokenModel.fromUser(user),
      parsedRequest,
    );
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
        expiresIn: 3600,
        userModel: {
          ...userToken,
          hash: parsedRequest.userAgentHash,
        },
      },
      refreshToken: {
        expiresIn: 31536000,
        payload: {
          email: userToken.email,
          firstName: userToken.firstName,
          lastName: userToken.lastName,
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
