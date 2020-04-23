import { JwtAuthGuard } from '../../../auth/guards';
import { FamilyInfoUpdateDto, FamilyInfoCreateDto } from '../../dtos';
import { KycFamilyInfoService } from '../../services';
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
import { FamilyInfoInterface } from '../../interfaces';
import { ApiTags } from '@nestjs/swagger';
import { Roles, RolesEnum } from '../../../../lib';

const FAMILY_INFO: string = 'family-info';

@ApiTags('kyc')
@Controller('user/kyc')
@UseGuards(JwtAuthGuard)
@Roles(RolesEnum.user)
export class KycFamilyInfoController {
  constructor(protected readonly kycService: KycFamilyInfoService) {}

  @Get(FAMILY_INFO)
  public async getFamilyInfo(
    @User() user: UserTokenInterface,
  ): Promise<FamilyInfoInterface> {
    return this.kycService.getInfo(user.id);
  }

  @Post(FAMILY_INFO)
  @HttpCode(HttpStatus.CREATED)
  public async createFamilyInfo(
    @Body() dto: FamilyInfoCreateDto,
    @User() user: UserTokenInterface,
  ): Promise<FamilyInfoInterface> {
    return this.kycService.createInfo(user.id, dto);
  }

  @Patch(FAMILY_INFO)
  public async updateFamilyInfo(
    @Body() dto: FamilyInfoUpdateDto,
    @User() user: UserTokenInterface,
  ): Promise<FamilyInfoInterface> {
    return this.kycService.updateInfo(user.id, dto);
  }
}
