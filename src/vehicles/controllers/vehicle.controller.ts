import { Controller, UseGuards, Get, Post, Body, Patch, Delete, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { UserSchemaName } from './../../users/schemas';
import { UserModel } from './../../users/models';
import { FastifyRequest } from 'fastify';
import { AbstractController, ParamModel, Roles, RolesEnum, JwtAuthGuard } from './../../../lib';
import { VehicleService } from './../services';
import {
  CreateVehicleDto,
  VehiclePricingDto,
  UpdateVehicleDto,
  RecentLocationDto,
} from './../dtos';
import {
  VehicleInterface,
  VehiclePricingInterface,
  VehicleWithImagesInterface,
} from '../interfaces';
import { VehicleCreateVoter, VehicleUpdateVoter } from '../voters';
import { VehicleStatusEnum } from '../enums';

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
  ): Promise<VehicleWithImagesInterface[]> {
    return this.vehicleService.populateVehiclesImages(
      await this.vehicleService.findAllByUserId(user.id),
    );
  }

  @Get(':id')
  @Roles(RolesEnum.user)
  public async findById(
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleWithImagesInterface> {
    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Post()
  @Roles(RolesEnum.user)
  public async createVehicle(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @Body() dto: CreateVehicleDto,
    @Req() request: FastifyRequest,
  ): Promise<VehicleWithImagesInterface> {
    await this.denyAccessUnlessGranted(VehicleCreateVoter.CREATE, user, request);

    const vehicle = await this.vehicleService.create(user.id, dto);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Patch(':vehicleId/pricing')
  @Roles(RolesEnum.driver, RolesEnum.owner)
  public async updatePrice(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: VehiclePricingDto,
  ): Promise<VehicleWithImagesInterface> {
    vehicle = await this.vehicleService.updatePricing(vehicle, dto);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Get(':vehicleId/pricing')
  @Roles(RolesEnum.driver, RolesEnum.owner)
  public async getPrice(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehiclePricingInterface> {
    return vehicle.pricing;
  }

  @Patch(':vehicleId')
  @Roles(RolesEnum.driver, RolesEnum.owner) // TODO Test this endpoint
  public async updateVehicleById(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: UpdateVehicleDto,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessUnlessGranted(VehicleUpdateVoter.UPDATE, vehicle, request);

    vehicle = await this.vehicleService.update(vehicle.id, dto);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Delete(':vehicleId')
  @Roles(RolesEnum.owner) // TODO Test endpoint
  public async deleteVehicleById(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    return this.vehicleService.delete(vehicle);
  }

  @Post(':vehicleId/assign-driver')
  @Roles(RolesEnum.owner)
  public async assignDriver(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<VehicleWithImagesInterface> {
    vehicle = await this.vehicleService.updateDriver(vehicle, user.id);
    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Patch(':vehicleId/list')
  @Roles(RolesEnum.owner, RolesEnum.driver)
  public async ListVehicle(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleWithImagesInterface> {
    vehicle = await this.vehicleService.updateStatus(vehicle, VehicleStatusEnum.Listed);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Patch(':vehicleId/unlist')
  @Roles(RolesEnum.owner, RolesEnum.driver)
  public async unListVehicle(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    vehicle = await this.vehicleService.updateStatus(vehicle, VehicleStatusEnum.UnListed);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Post(':vehicleId/recent-location')
  @Roles(RolesEnum.driver)
  public async updateRecentLocation(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: RecentLocationDto,
  ): Promise<VehicleWithImagesInterface> {
    vehicle = await this.vehicleService.updateRecentLocation(vehicle.id, dto);

    return this.vehicleService.populateVehicleImages(vehicle);
  }

  @Get(':vehicleId/recent-location')
  @Roles(RolesEnum.user)
  public async getRecentLocation(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<RecentLocationDto> {
    return { recentLoc: vehicle.recentLoc };
  }
}
