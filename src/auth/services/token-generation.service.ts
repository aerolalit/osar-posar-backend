import { UserTokenInterface } from '../interfaces/user-token.interface';
import { TokensParamsInterface } from '../interfaces/tokens-params.interface';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenResultInterface } from '../interfaces';
import { classToPlain } from 'class-transformer';

@Injectable()
export class TokenGenerationService {
  constructor(private readonly jwtService: JwtService) {}

  public async issueToken(
    params: TokensParamsInterface,
  ): Promise<TokenResultInterface> {
    return {
      accessToken: this.encodeAccessToken(
        params.accessToken.userModel,
        params.accessToken.expiresIn,
      ),
      refreshToken: this.encodeRefreshToken(
        params.refreshToken.payload,
        params.refreshToken.expiresIn,
      ),
    };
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
