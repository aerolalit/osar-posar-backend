import { RolesEnum } from './../../../lib/auth/enum/roles.enum';
import { JwtAuthGuard } from './../../auth/guards/jwt-auth.guard';
import { VerifyTempTokenDto } from './../dtos/temp-token.dto';
import { MobileNoVerificationTokenService } from './../services/mobile-no-verification-token.service';
import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  Post,
  HttpCode,
  Body,
  HttpStatus,
  UseGuards,
  Req,
} from '@nestjs/common';
import { User } from '../../auth/decorator';
import { UserTokenInterface } from '../../auth';
import { Roles } from '../../../lib';

@ApiTags('verify')
@Controller('verify')
@UseGuards(JwtAuthGuard)
export class TokenVerificationController {
  constructor(
    private readonly mobileTokenService: MobileNoVerificationTokenService,
  ) {}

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
