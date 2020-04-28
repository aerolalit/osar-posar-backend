import { JwtAuthGuard } from '../../../auth/guards';
import { AddressInfoUpdateDto, AddressInfoCreateDto } from '../../dtos';
import { KycAddressInfoService } from '../../services';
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
import { AddressInfoInterface } from '../../interfaces';
import { ApiTags } from '@nestjs/swagger';
import { Roles, RolesEnum } from '../../../../lib';

const ADRESS_INFO: string = 'address-info';

@ApiTags('kyc')
@Controller('user/kyc')
@UseGuards(JwtAuthGuard)
@Roles(RolesEnum.user)
export class KycAddressInfoController {
  constructor(protected readonly kycService: KycAddressInfoService) {}

  @Get(ADRESS_INFO)
  public async getAddressInfo(
    @User() user: UserTokenInterface,
  ): Promise<AddressInfoInterface> {
    return this.kycService.getInfo(user.id);
  }

  @Post(ADRESS_INFO)
  @HttpCode(HttpStatus.CREATED)
  public async createAddressInfo(
    @Body() dto: AddressInfoCreateDto,
    @User() user: UserTokenInterface,
  ): Promise<AddressInfoInterface> {
    return this.kycService.createInfo(user.id, dto);
  }

  @Patch(ADRESS_INFO)
  public async updateAddressInfo(
    @Body() dto: AddressInfoUpdateDto,
    @User() user: UserTokenInterface,
  ): Promise<AddressInfoInterface> {
    return this.kycService.updateInfo(user.id, dto);
  }
}
