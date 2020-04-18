import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  UseGuards,
  Get,
  Param,
  Post,
  Body,
  Patch,
} from '@nestjs/common';
import { CreateDrivingLicenseDto, UpdateDrivingLicenseDto } from './../dtos';
import { UserTokenInterface } from './../../auth/interfaces';
import { DrivingLicenseService } from './../services';
import { JwtAuthGuard } from './../../auth/guards';
import { DrivingLicenseInterface } from '../interfaces';
import { User } from '../../auth/decorator';
import { DrivingLicenseModel } from '../models';

const ID: string = ':id';

@ApiTags('driving-license')
@Controller('driving-license')
@UseGuards(JwtAuthGuard)
export class DrivingLicenseController {
  constructor(private readonly drivingLicenseService: DrivingLicenseService) {}

  @Get()
  public async getAllDrivingLicenses(
    @User() user: UserTokenInterface,
  ): Promise<DrivingLicenseInterface[]> {
    return this.drivingLicenseService.findAllOfUser(user.id);
  }

  @Get(ID)
  public async getDrivingLicense(
    @Param('id') drivingLicenseId: string,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseService.findOneById(drivingLicenseId);
  }

  @Post()
  public async createDrivingLicense(
    @User() user: UserTokenInterface,
    @Body() dto: CreateDrivingLicenseDto,
  ): Promise<DrivingLicenseModel> {
    return this.drivingLicenseService.create(user.id, dto);
  }

  @Patch(ID)
  public async updateDrivingLicenseDto(
    @Param('id') drivingLicenseId: string,
    @Body() dto: UpdateDrivingLicenseDto,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseService.update(drivingLicenseId, dto);
  }
}
