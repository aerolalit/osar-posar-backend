import { RequestParser } from './../../auth/services';
import {
  FastifyRequestWithIpInterface,
  RequestFingerPrintInterface,
  TokenResultInterface,
} from './../../auth/interfaces';
import { ApiTags } from '@nestjs/swagger';
import { RegistrationService, UserService } from '../services';
import { RegisterUserDto } from '../dtos';
import {
  Controller,
  Post,
  HttpStatus,
  HttpCode,
  Body,
  Req,
} from '@nestjs/common';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(private readonly registrationService: RegistrationService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  public async register(
    @Body() dto: RegisterUserDto,
    @Req() request: FastifyRequestWithIpInterface,
  ): Promise<TokenResultInterface> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(
      request,
    );

    return this.registrationService.register(dto, parsedRequest);
  }
}
