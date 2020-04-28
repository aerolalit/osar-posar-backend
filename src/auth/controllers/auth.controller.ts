import { RefreshAuthGuard } from './../guards';
import { RequestParser, AuthService } from '../services';
import {
  RequestFingerPrintInterface,
  FastifyRequestWithIpInterface,
  TokenResultInterface,
  RefreshTokenPayloadInterface,
  AccessTokenResultInterface,
} from '../interfaces';
import { LoginRequestDto } from '../dtos';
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
import { User } from '../decorator';
import { Roles, RolesEnum } from '../../../lib';

@Controller('auth')
@ApiTags('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @Roles(RolesEnum.anonymous)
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

  @Get('refresh')
  @Roles(RolesEnum.user)
  @UseGuards(RefreshAuthGuard)
  public async refresh(
    @User() refreshTokenPayload: RefreshTokenPayloadInterface,
    @Req() request: FastifyRequestWithIpInterface,
  ): Promise<AccessTokenResultInterface> {
    const parsedRequest: RequestFingerPrintInterface = RequestParser.parse(
      request,
    );

    return this.authService.handleTokenRefreshRequest(
      refreshTokenPayload,
      parsedRequest,
    );
  }
}
