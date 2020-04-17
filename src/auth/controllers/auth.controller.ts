import { JwtAuthGuard } from './../guards/jwt-auth.guard';
import { RequestParser } from '../services/request-parser.service';
import { RequestFingerPrintInterface } from '../interfaces/request-fingerprint';
import { FastifyRequestWithIpInterface } from '../interfaces/fastify-request-with-ip.interface';
import { AuthService } from '../services/auth.service';
import { LoginRequestDto } from '../dtos/login-request.dto';
import {
  INVALID_CREDENTIALS_MESSAGE,
  ACCESS_GRANTED,
} from '../constants/message';
import {
  Controller,
  Post,
  HttpStatus,
  Body,
  Req,
  UseGuards,
  Get,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { TokenResultInterface } from '../interfaces';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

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
  ): Promise<TokenResultInterface> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(
      request,
    );

    return this.authService.handleLoginRequest(dto, parsedRequest);
  }

  @Get('test')
  @UseGuards(JwtAuthGuard)
  public async test(@Req() request: any) {
    return 'hello world';
  }
}
