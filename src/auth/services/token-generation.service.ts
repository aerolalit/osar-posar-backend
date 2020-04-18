import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { classToPlain } from 'class-transformer';
import {
  AccessTokenParamsInterface,
  UserTokenInterface,
  TokensParamsInterface,
  TokenResultInterface,
  AccessTokenResultInterface,
} from './../interfaces';

@Injectable()
export class TokenGenerationService {
  constructor(private readonly jwtService: JwtService) {}

  public async issueToken(
    params: AccessTokenParamsInterface,
  ): Promise<AccessTokenResultInterface>;
  public async issueToken(
    params: TokensParamsInterface,
  ): Promise<TokenResultInterface>;
  public async issueToken(params: any): Promise<any> {
    const resultToken: TokenResultInterface = {
      accessToken: this.encodeAccessToken(
        params.accessToken.userModel,
        params.accessToken.expiresIn,
      ),
    };

    if (params.refreshToken) {
      resultToken.refreshToken = this.encodeRefreshToken(
        params.refreshToken.payload,
        params.refreshToken.expiresIn,
      );
    }

    return resultToken;
  }

  private encodeAccessToken(
    userToken: UserTokenInterface,
    expiresIn: number,
  ): string {
    const user: any = classToPlain<UserTokenInterface>(userToken);

    return this.jwtService.sign(
      { user },
      { expiresIn: this.encodeTime(expiresIn) },
    );
  }

  private encodeRefreshToken(payload: any, expiresIn: number): string {
    return this.jwtService.sign(
      { payload },
      { expiresIn: this.encodeTime(expiresIn) },
    );
  }

  private encodeTime(seconds: number): string {
    return seconds + 's';
  }
}
