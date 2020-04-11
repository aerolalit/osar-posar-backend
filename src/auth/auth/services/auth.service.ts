import { RequestFingerPrintInterface } from './../interfaces/request-fingerprint';
import { INVALID_CREDENTIALS_MESSAGE } from './../constants/message';
import { PasswordEncoder } from './../../users/tools/password.encoder';
import { UserService } from './../../users/services/user.service';
import { UserModel } from './../../users/models/user.model';
import { LoginRequestDto } from './../dtos/login-request.dto';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) { }

  public async handleLoginRequest(
    dto: LoginRequestDto,
    parsedRequest: RequestFingerPrintInterface,
  ): Promise<boolean> {
    const user: UserModel = await this.userService.findOneByEmail(dto.email);
    const isPasswordValid: boolean = PasswordEncoder.isPasswordValid(
      dto.plainPassword,
      user.salt,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException(INVALID_CREDENTIALS_MESSAGE);
    }

    return isPasswordValid;
  }
}
