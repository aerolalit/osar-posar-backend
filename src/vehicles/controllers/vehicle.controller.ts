import {
  Controller,
  UseGuards,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { UserSchemaName } from './../../users/schemas';
import { UserModel } from './../../users/models';
import { VehicleDeleteVoter } from './../voters';
import { FastifyRequest } from 'fastify';
import {
  AbstractController,
  ParamModel,
  Roles,
  RolesEnum,
} from './../../../lib';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleService } from './../services';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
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
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    await this.denyAccessIfVehicleDoesNotBelongToUser(vehicle, user);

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

  @Delete(':id')
  @Roles(RolesEnum.sahuji) // TODO Test endpoint
  public async deleteVehicleById(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessIfVehicleDoesNotBelongToUser(vehicle, user);
    await this.denyAccessUnlessGranted(
      VehicleDeleteVoter.DELETE,
      vehicle,
      request,
    );

    return this.vehicleService.delete(vehicle.id);
  }

  private async denyAccessIfVehicleDoesNotBelongToUser(
    vehicle: VehicleModel,
    user: UserModel,
  ): Promise<void> {
    if (vehicle.owner !== user.id || vehicle.drivers.includes(user.id)) {
      throw new BadRequestException(
        `user with id ${user.id} does not have update/delete access to vehicle with id ${vehicle.id}.`,
      );
    }
  }
}
