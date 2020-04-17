import { PersonalInfoUpdateDto, PersonalInfoCreateDto } from './../../dtos';
import { KycPersonalInfoService } from './../../services';
import { HttpCode, HttpStatus, Body, Post, Get, Patch } from '@nestjs/common';
import { UserTokenInterface } from '../../../auth';
import { User } from './../../../auth/decorator';
import { PersonalInfoInterface } from '../../interfaces';

const PERSONAL_INFO: string = 'personal-info';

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
