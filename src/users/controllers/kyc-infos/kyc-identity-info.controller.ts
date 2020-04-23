import { JwtAuthGuard } from '../../../auth/guards';
import { IdentityInfoUpdateDto, IdentityInfoCreateDto } from '../../dtos';
import { KycIdentityInfoService } from '../../services';
import {
  HttpCode,
  HttpStatus,
  Body,
  Post,
  Get,
  Patch,
  Controller,
  UseGuards,
} from '@nestjs/common';
import { UserTokenInterface } from '../../../auth';
import { User } from '../../../auth/decorator';
import { IdentityInfoInterface } from '../../interfaces';
import { ApiTags } from '@nestjs/swagger';
import { Roles, RolesEnum } from '../../../../lib';

const IDENTITY_INFO: string = 'identity-info';

@ApiTags('kyc')
@Controller('user/kyc')
@Roles(RolesEnum.user)
@UseGuards(JwtAuthGuard)
export class KycIdentityInfoController {
  constructor(protected readonly kycService: KycIdentityInfoService) {}

  @Get(IDENTITY_INFO)
  public async getIdentityInfo(
    @User() user: UserTokenInterface,
  ): Promise<IdentityInfoInterface> {
    return this.kycService.getInfo(user.id);
  }

  @Post(IDENTITY_INFO)
  @HttpCode(HttpStatus.CREATED)
  public async createIdentityInfo(
    @Body() dto: IdentityInfoCreateDto,
    @User() user: UserTokenInterface,
  ): Promise<IdentityInfoInterface> {
    return this.kycService.createInfo(user.id, dto);
  }

  @Patch(IDENTITY_INFO)
  public async updateIdentityInfo(
    @Body() dto: IdentityInfoUpdateDto,
    @User() user: UserTokenInterface,
  ): Promise<IdentityInfoInterface> {
    return this.kycService.updateInfo(user.id, dto);
  }
}
