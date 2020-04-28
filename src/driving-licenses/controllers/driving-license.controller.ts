import { RolesEnum } from './../../../lib/auth/enum/roles.enum';
import {
  Controller,
  UseGuards,
  Get,
  Post,
  Body,
  Patch,
  Req,
  Delete,
  BadRequestException,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { ApiTags } from '@nestjs/swagger';
import { AbstractController, ParamModel, Roles } from './../../../lib';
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
@Roles(RolesEnum.user)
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
  @Roles(RolesEnum.user)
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

  @Post(':id/request-verification')
  public async requestVerification(
    @ParamModel({ _id: ':id', user: ':userId' }, DrivingLicenseSchemaName)
    drivingLicense: DrivingLicenseModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseUpdateVoter.UPDATE,
      drivingLicense,
      request,
    );

    if (drivingLicense.isVerified) {
      throw new BadRequestException(
        `driving license with id ${drivingLicense.id} is already verified`,
      );
    } else if (drivingLicense.verificationRequested) {
      throw new BadRequestException(
        `Verification already requested for driving license with id ${drivingLicense.id}`,
      );
    }

    return this.drivingLicenseService.requestVerification(drivingLicense);
  }

  @Post(':id/cancel-verification-request')
  public async cancelVerificationRequest(
    @ParamModel({ _id: ':id', user: ':userId' }, DrivingLicenseSchemaName)
    drivingLicense: DrivingLicenseModel,
    @Req() request: FastifyRequest,
  ): Promise<DrivingLicenseInterface> {
    await this.denyAccessUnlessGranted(
      DrivingLicenseUpdateVoter.UPDATE,
      drivingLicense,
      request,
    );

    if (drivingLicense.isVerified) {
      throw new BadRequestException(
        `driving license with id ${drivingLicense.id} is already verified`,
      );
    } else if (!drivingLicense.verificationRequested) {
      throw new BadRequestException(
        `No verification request was made for driving license with id ${drivingLicense.id}`,
      );
    }

    return this.drivingLicenseService.cancelVerificationRequest(drivingLicense);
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

    return this.drivingLicenseService.delete(drivingLicense);
  }
}
