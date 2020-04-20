import { DrivingLicenseSchemaName } from './../schemas';
import { AbstractController, ParamModel } from './../../../lib';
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
import { DrivingLicenseCreateVoter } from '../voters';

const ID: string = ':id';

@ApiTags('driving-license')
@Controller('user/:userId/driving-licenses')
@UseGuards(JwtAuthGuard)
export class DrivingLicenseController extends AbstractController {
  constructor(private readonly drivingLicenseService: DrivingLicenseService) {
    super();
  }

  @Get()
  public async getAllDrivingLicenses(
    @Param('userId') userId: string,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface[]> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseCreateVoter.READ,
      userId,
      request,
    );

    return this.drivingLicenseService.findAllOfUser(userId);
  }

  @Get(ID)
  public async getDrivingLicense(
    @Param('userId') userId: string,
    @Param('id') drivingLicenseId: string,
    @ParamModel(':id', DrivingLicenseSchemaName, true)
    drivingLicense: DrivingLicenseModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseCreateVoter.READ,
      userId,
      request,
    );

    return this.drivingLicenseService.findOneById(drivingLicenseId);
  }

  @Post()
  public async createDrivingLicense(
    @Param('userId') userId: string,
    @Body() dto: CreateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseModel> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseCreateVoter.READ,
      userId,
      request,
    );

    return this.drivingLicenseService.create(userId, dto);
  }

  @Patch(ID)
  public async updateDrivingLicenseDto(
    @Param('userId') userId: string,
    @Param('id') drivingLicenseId: string,
    @Body() dto: UpdateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseCreateVoter.READ,
      userId,
      request,
    );

    return this.drivingLicenseService.update(drivingLicenseId, dto);
  }
}
