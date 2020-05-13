import { Roles, UserTokenInterface, RolesEnum } from '../../../lib';
import { JwtAuthGuard } from './../../auth/guards';
import { VerifyTempTokenDto } from './../dtos/temp-token.dto';
import { MobileNoVerificationTokenService } from './../services';
import { ApiTags } from '@nestjs/swagger';
import { Controller, Post, HttpCode, Body, HttpStatus, UseGuards, Req } from '@nestjs/common';
import { User } from '../../auth/decorator';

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
