import { EventDispatcher } from './../../../lib';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as $ from 'mongo-dot-notation';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { VehicleInterface } from '../interfaces';
import {
  VEHICLE_REGISTRATION_EVENT,
  VEHICLE_DELETED_EVENT,
} from '../constants';

@Injectable()
export class VehicleService {
  constructor(
    @InjectModel(VehicleSchemaName)
    private readonly vehicleModel: Model<VehicleModel>,
    private readonly eventDispatcher: EventDispatcher,
  ) {}

  public async findAllByUserId(userId: string): Promise<VehicleInterface[]> {
    return this.vehicleModel.find({
      $or: [{ owner: userId }, { driver: userId }],
    });
  }

  public async findById(vehicleId: string): Promise<VehicleModel> {
    return this.vehicleModel.findById(vehicleId);
  }

  public async create(
    userId: string,
    dto: CreateVehicleDto,
  ): Promise<VehicleModel> {
    const vehicle: VehicleModel = await this.vehicleModel.create({
      ...dto,
      driver: userId,
      owner: userId,
    });

    await this.eventDispatcher.dispatch(
      VEHICLE_REGISTRATION_EVENT,
      vehicle,
      userId,
    );

    return vehicle;
  }

  public async update(
    vehicleId: string,
    dto: UpdateVehicleDto,
  ): Promise<VehicleModel> {
    return this.vehicleModel.findByIdAndUpdate(vehicleId, $.flatten(dto), {
      new: true,
    });
  }

  public async delete(vehicle: VehicleModel): Promise<VehicleModel> {
    this.eventDispatcher.dispatch(VEHICLE_DELETED_EVENT, vehicle);

    return this.vehicleModel.findByIdAndDelete(vehicle.id);
  }
}
