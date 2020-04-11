import { RequestParser } from './../services/request-parser.service';
import { RequestFingerPrintInterface } from './../interfaces/request-fingerprint';
import { FastifyRequestWithIpInterface } from './../interfaces/fastify-request-with-ip.interface';
import { AuthService } from './../services/auth.service';
import { LoginRequestDto } from './../dtos/login-request.dto';
import {
  INVALID_CREDENTIALS_MESSAGE,
  ACCESS_GRANTED,
} from './../constants/message';
import { Controller, Post, HttpStatus, Body, Req } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  @ApiResponse({
    description: INVALID_CREDENTIALS_MESSAGE,
    status: HttpStatus.UNAUTHORIZED,
  })
  @ApiResponse({
    description: ACCESS_GRANTED,
    status: HttpStatus.OK,
    type: null,
  })
  public async login(
    @Body() dto: LoginRequestDto,
    @Req() request: FastifyRequestWithIpInterface,
  ): Promise<boolean> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(request);

    return this.authService.handleLoginRequest(dto, parsedRequest);
  }
}
