import { FastifyRequest } from 'fastify';
import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  UseGuards,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Req,
} from '@nestjs/common';
import { CreateDrivingLicenseDto, UpdateDrivingLicenseDto } from './../dtos';
import { DrivingLicenseService } from './../services';
import { JwtAuthGuard } from './../../auth/guards';
import { DrivingLicenseInterface } from '../interfaces';
import { DrivingLicenseModel } from '../models';

const ID: string = ':id';

@ApiTags('driving-license')
@Controller('user/:userId/driving-licenses')
@UseGuards(JwtAuthGuard)
export class DrivingLicenseController {
  constructor(private readonly drivingLicenseService: DrivingLicenseService) {}

  @Get()
  public async getAllDrivingLicenses(
    @Param('userId') userId: string,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface[]> {
    return this.drivingLicenseService.findAllOfUser(userId);
  }

  @Get(ID)
  public async getDrivingLicense(
    @Param('id') drivingLicenseId: string,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseService.findOneById(drivingLicenseId);
  }

  @Post()
  public async createDrivingLicense(
    @Param('userId') userId: string,
    @Body() dto: CreateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseModel> {
    return this.drivingLicenseService.create(userId, dto);
  }

  @Patch(ID)
  public async updateDrivingLicenseDto(
    @Param('id') drivingLicenseId: string,
    @Body() dto: UpdateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseService.update(drivingLicenseId, dto);
  }
}
