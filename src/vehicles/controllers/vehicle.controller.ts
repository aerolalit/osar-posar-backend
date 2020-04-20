import { VehicleUpdateVoter } from './../voters/vehicle-update.voter';
import { VehicleModel } from './../models/vehicle.model';
import { VehicleSchemaName } from './../schemas/vehicle.schema';
import { UserSchemaName } from './../../users/schemas/user.schema';
import { UserModel } from './../../users/models/user.model';
import { VehicleDeleteVoter } from './../voters';
import { FastifyRequest } from 'fastify';
import { AbstractController, ParamModel } from './../../../lib';
import {
  Controller,
  UseGuards,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  Req,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleService } from './../services';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
import { VehicleInterface } from '../interfaces';
import { User } from '../../auth/decorator';
import { UserTokenInterface } from '../../auth';
import { VehicleCreateVoter } from '../voters';
import { request } from 'http';

@ApiTags('vehicles')
@Controller('user/:userId/vehicles')
@UseGuards(JwtAuthGuard)
export class VehicleController extends AbstractController {
  constructor(private readonly vehicleService: VehicleService) {
    super();
  }

  @Get()
  public async gelAllVehicles(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
  ): Promise<VehicleInterface[]> {
    return this.vehicleService.findAllByUserId(user.id);
  }

  @Get(':id')
  public async findById(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<VehicleInterface> {
    await this.denyAccessIfVehicleDoesNotBelongToUser(vehicle, user);

    return vehicle;
  }

  @Post()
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

  @Patch(':id')
  public async updateVehicleById(
    @ParamModel(':userId', UserSchemaName) user: UserModel,
    @ParamModel(':id', VehicleSchemaName) vehicle: VehicleModel,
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
