import { VehicleDeleteVoter } from './../voters/vehicle-delete.voter';
import { FastifyRequest } from 'fastify';
import { AbstractController } from './../../../lib';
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
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleService } from './../services';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
import { VehicleInterface } from '../interfaces';
import { User } from '../../auth/decorator';
import { UserTokenInterface } from '../../auth';
import { VehicleCreateVoter } from '../voters';

@ApiTags('vehicles')
@Controller('user/:userId/vehicles')
@UseGuards(JwtAuthGuard)
export class VehicleController extends AbstractController {
  constructor(private readonly vehicleService: VehicleService) {
    super();
  }

  @Get()
  public async gelAllVehicles(
    @Param('userId') userId: string,
  ): Promise<VehicleInterface[]> {
    return this.vehicleService.findAllByUserId(userId);
  }

  @Get(':id')
  public async findById(
    @Param('id') vehicleId: string,
  ): Promise<VehicleInterface> {
    return this.vehicleService.findById(vehicleId);
  }

  @Post()
  public async createVehicle(
    @Param('userId') userId: string,
    @User() userToken: UserTokenInterface,
    @Body() dto: CreateVehicleDto,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessUnlessGranted(
      VehicleCreateVoter.CREATE,
      userId,
      request,
    );

    return this.vehicleService.create(userToken.id, dto);
  }

  @Patch(':id')
  public async updateVehicleById(
    @Param('id') vehicleId: string,
    @Body() dto: UpdateVehicleDto,
  ): Promise<VehicleInterface> {
    return this.vehicleService.update(vehicleId, dto);
  }

  @Delete(':id')
  public async deleteVehicleById(
    @Param('userId') userId: string,
    @Param('id') vehicleId: string,
    @Req() request: FastifyRequest,
  ): Promise<VehicleInterface> {
    await this.denyAccessUnlessGranted(
      VehicleDeleteVoter.DELETE,
      userId,
      request,
    );

    return this.vehicleService.delete(vehicleId);
  }
}
