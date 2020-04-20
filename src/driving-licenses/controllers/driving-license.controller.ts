import {
  Controller,
  UseGuards,
  Get,
  Post,
  Body,
  Patch,
  Req,
  Delete,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { ApiTags } from '@nestjs/swagger';
import { AbstractController, ParamModel } from './../../../lib';
import { UserModel } from './../../users/models';
import { UserSchemaName } from './../../users/schemas';
import { DrivingLicenseSchemaName } from './../schemas';
import { CreateDrivingLicenseDto, UpdateDrivingLicenseDto } from './../dtos';
import { DrivingLicenseService } from './../services';
import { JwtAuthGuard } from './../../auth/guards';
import { DrivingLicenseInterface } from '../interfaces';
import { DrivingLicenseModel } from '../models';
import {
  DrivingLicenseCreateVoter,
  DrivingLicenseReadVoter,
  DrivingLicenseUpdateVoter,
  DrivingLicenseReadAllVoter,
  DrivingLicenseDeleteVoter,
} from '../voters';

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
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface[]> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseReadAllVoter.READALL,
      user,
      request,
    );

    return this.drivingLicenseService.findAllOfUser(user.id);
  }

  @Get(ID)
  public async getDrivingLicense(
    @ParamModel({ _id: ':id', user: ':userId' }, DrivingLicenseSchemaName)
    drivingLicense: DrivingLicenseModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseModel> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseReadVoter.READ,
      drivingLicense,
      request,
    );

    return drivingLicense;
  }

  @Post()
  public async createDrivingLicense(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @Body() dto: CreateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseModel> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseCreateVoter.CREATE,
      user,
      request,
    );

    return this.drivingLicenseService.create(user.id, dto);
  }

  @Patch(ID)
  public async updateDrivingLicense(
    @ParamModel({ _id: ':id', user: ':userId' }, DrivingLicenseSchemaName)
    drivingLicense: DrivingLicenseModel,
    @Body() dto: UpdateDrivingLicenseDto,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseUpdateVoter.UPDATE,
      drivingLicense,
      request,
    );

    return this.drivingLicenseService.update(drivingLicense.id, dto);
  }

  @Delete(ID)
  public async deleteDrivingLicense(
    @ParamModel({ _id: ':id', user: ':userId' }, DrivingLicenseSchemaName)
    drivingLicense: DrivingLicenseModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseDeleteVoter.DELETE,
      drivingLicense,
      request,
    );

    return this.drivingLicenseService.deleteById(drivingLicense.id);
  }
}
