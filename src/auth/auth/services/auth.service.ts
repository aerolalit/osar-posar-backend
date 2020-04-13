import { RequestFingerPrintInterface } from './../interfaces/request-fingerprint';
import { INVALID_CREDENTIALS_MESSAGE } from './../constants/message';
import { PasswordEncoder } from './../../users/tools';
import { UserService } from './../../users/services';
import { UserModel } from './../../users/models';
import { LoginRequestDto } from './../dtos';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { TokenService } from '../services/token.service';
import { TokenResultInterface } from '../interfaces';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly tokenService: TokenService,
  ) {}

  public async handleLoginRequest(
    dto: LoginRequestDto,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<TokenResultInterface> {
    const user: UserModel = await this.userService.findOneByEmail(dto.email);
    const isPasswordValid: boolean = PasswordEncoder.isPasswordValid(
      dto.plainPassword,
      user.salt,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    return this.tokenService.issueToken(user, parsedRequest);
  }
}
