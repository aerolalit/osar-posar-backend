import { JwtAuthGuard } from '../../../auth/guards';
import { PersonalInfoUpdateDto, PersonalInfoCreateDto } from '../../dtos';
import { KycPersonalInfoService } from '../../services';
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
import { PersonalInfoInterface } from '../../interfaces';
import { ApiTags } from '@nestjs/swagger';
import { Roles, RolesEnum } from '../../../../lib';

const PERSONAL_INFO: string = 'personal-info';

@ApiTags('kyc')
@Controller('user/kyc')
@Roles(RolesEnum.user)
@UseGuards(JwtAuthGuard)
export class KycPersonalInfoController {
  constructor(protected readonly kycService: KycPersonalInfoService) {}

  @Get(PERSONAL_INFO)
  public async getPersonalInfo(
    @User() user: UserTokenInterface,
  ): Promise<PersonalInfoInterface> {
    return this.kycService.getInfo(user.id);
  }

  @Post(PERSONAL_INFO)
  @HttpCode(HttpStatus.CREATED)
  public async createPersonalInfo(
    @Body() dto: PersonalInfoCreateDto,
    @User() user: UserTokenInterface,
  ): Promise<PersonalInfoInterface> {
    return this.kycService.createInfo(user.id, dto);
  }

  @Patch(PERSONAL_INFO)
  public async updatePersonalInfo(
    @Body() dto: PersonalInfoUpdateDto,
    @User() user: UserTokenInterface,
  ): Promise<PersonalInfoInterface> {
    return this.kycService.updateInfo(user.id, dto);
  }
}
