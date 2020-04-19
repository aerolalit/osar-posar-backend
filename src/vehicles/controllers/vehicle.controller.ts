import {
  Controller,
  UseGuards,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './../../auth/guards';
import { VehicleService } from './../services';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
import { VehicleInterface } from '../interfaces';
import { User } from '../../auth/decorator';
import { UserTokenInterface } from '../../auth';

@ApiTags('vehicles')
@Controller('user/:userId/vehicles')
@UseGuards(JwtAuthGuard)
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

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
    @User() userToken: UserTokenInterface,
    @Body() dto: CreateVehicleDto,
  ): Promise<VehicleInterface> {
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
    @Param('id') vehicleId: string,
    @User() userToken: UserTokenInterface,
  ): Promise<VehicleInterface> {
    return this.vehicleService.delete(vehicleId);
  }
}
