import { RequestFingerPrintInterface } from '../interfaces';
import { INVALID_CREDENTIALS_MESSAGE } from '../constants/message';
import { PasswordEncoder } from '../../users/tools';
import { UserService } from '../../users/services';
import { UserModel } from '../../users/models';
import { LoginRequestDto } from '../dtos';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { TokenService } from './token.service';
import { RefreshTokenModel } from '../models';
import {
  TokenResultInterface,
  AccessTokenResultInterface,
  RefreshTokenPayloadInterface,
  EventDispatcher,
} from '../../../lib';
import { LOGIN_SUCCESS_EVENT } from '../constants';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly tokenService: TokenService,
    private readonly eventDispatcher: EventDispatcher,
  ) {}

  public async handleLoginRequest(
    dto: LoginRequestDto,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    const user: UserModel = await this.userService.findOneByMobileNumberOrEmail(
      dto.mobileNoOrEmail,
    );

    if (!user || !PasswordEncoder.isPasswordValid(dto.plainPassword, user.salt, user.password)) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    await this.eventDispatcher.dispatch(LOGIN_SUCCESS_EVENT, { user: user });

    return this.tokenService.issueToken(user, parsedRequest);
  }

  public async handleTokenRefreshRequest(
    refreshTokenPayload: RefreshTokenPayloadInterface,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<AccessTokenResultInterface> {
    const user: UserModel = await this.userService.findOneById(refreshTokenPayload.userId);
    const tokenEntity: RefreshTokenModel = await this.tokenService.findOneById(
      refreshTokenPayload.tokenId,
    );

    if (!(user && tokenEntity)) {
      throw new UnauthorizedException('Invalid token');
    }

    return this.tokenService.refreshToken(user, tokenEntity, parsedRequest);
  }
}
