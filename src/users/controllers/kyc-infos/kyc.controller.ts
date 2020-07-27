import { ApiTags } from '@nestjs/swagger';
import { Controller, Get, UseGuards, Patch, Body } from '@nestjs/common';
import { KycService } from '../../services';
import { User, UserTokenInterface, JwtAuthGuard, Roles, RolesEnum } from '../../../../lib';
import { KycModel } from '../../models';
import { KycDto } from '../../dtos/kyc-infos/kyc.dto';

@ApiTags('kyc')
@Controller('kyc')
@UseGuards(JwtAuthGuard)
@Roles(RolesEnum.user)
export class KycController {
  constructor(protected readonly kycService: KycService) {}

  @Get()
  public async getKyc(@User() user: UserTokenInterface): Promise<KycModel> {
    return (await this.kycService.get(user.id)) || ({} as KycModel);
  }

  @Patch()
  public async updateKyc(@User() user: UserTokenInterface, @Body() dto: KycDto): Promise<KycModel> {
    return this.kycService.update(user.id, dto);
  }
}
