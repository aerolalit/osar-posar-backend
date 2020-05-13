import { Roles, UserTokenInterface, RolesEnum, JwtAuthGuard, User } from '../../../lib';
import { VerifyTempTokenDto } from './../dtos';
import { MobileNoVerificationTokenService } from './../services';
import { ApiTags } from '@nestjs/swagger';
import { Controller, Post, HttpCode, Body, HttpStatus, UseGuards, Req } from '@nestjs/common';

@ApiTags('verify')
@Controller('verify')
@UseGuards(JwtAuthGuard)
export class TokenVerificationController {
  constructor(private readonly mobileTokenService: MobileNoVerificationTokenService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Roles(RolesEnum.user)
  public async verify(
    @Body() dto: VerifyTempTokenDto,
    @User() userToken: UserTokenInterface,
    @Req() req: any,
  ): Promise<void> {
    await this.mobileTokenService.verifyToken(userToken.id, dto);
  }
}
