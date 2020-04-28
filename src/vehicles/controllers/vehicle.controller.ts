import {
  Controller,
  UseGuards,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Req,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { UserSchemaName } from './../../users/schemas';
import { UserModel } from './../../users/models';
import { FastifyRequest } from 'fastify';
import {
  AbstractController,
  ParamModel,
  Roles,
  RolesEnum,
} from './../../../lib';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleService } from './../services';
import {
  CreateVehicleDto,
  UpdateVehicleDto,
  RecentLocationDto,
} from './../dtos';
import { VehicleInterface } from '../interfaces';
import { VehicleCreateVoter, VehicleUpdateVoter } from '../voters';

@ApiTags('vehicles')
@Controller('user/:userId/vehicles')
@UseGuards(JwtAuthGuard)
export class VehicleController extends AbstractController {
  constructor(private readonly vehicleService: VehicleService) {
    super();
  }

  @Get()
  @Roles(RolesEnum.user)
  public async gelAllVehicles(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<VehicleInterface[]> {
    return this.vehicleService.findAllByUserId(user.id);
  }

  @Get(':id')
  @Roles(RolesEnum.user)
  public async findById(
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    return vehicle;
  }

  @Post()
  @Roles(RolesEnum.user)
  public async createVehicle(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @Body() dto: CreateVehicleDto,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessUnlessGranted(
      VehicleCreateVoter.CREATE,
      user,
      request,
    );

    return this.vehicleService.create(user.id, dto);
  }

  @Patch(':vehicleId')
  @Roles(RolesEnum.driver, RolesEnum.sahuji) // TODO Test this endpoint
  public async updateVehicleById(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: UpdateVehicleDto,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessUnlessGranted(
      VehicleUpdateVoter.UPDATE,
      vehicle,
      request,
    );

    return this.vehicleService.update(vehicle.id, dto);
  }

  @Delete(':vehicleId')
  @Roles(RolesEnum.sahuji) // TODO Test endpoint
  public async deleteVehicleById(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    return this.vehicleService.delete(vehicle);
  }

  @Post(':vehicleId/assign-driver')
  @Roles(RolesEnum.sahuji)
  public async assignDriver(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<VehicleInterface> {
    return this.vehicleService.updateDriver(vehicle, user.id);
  }

  @Post(':vehicleId/recent-location')
  @Roles(RolesEnum.driver)
  public async updateRecentLocation(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: RecentLocationDto,
  ): Promise<VehicleModel> {
    return this.vehicleService.updateRecentLocation(vehicle.id, dto);
  }

  @Get(':vehicleId/recent-location')
  @Roles(RolesEnum.user)
  public async getRecentLocation(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<RecentLocationDto> {
    return { recentLoc: vehicle.recentLoc };
  }
}
