import { EventDispatcher } from './../../../lib';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as $ from 'mongo-dot-notation';
import { CreateVehicleDto, UpdateVehicleDto } from './../dtos';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { VehicleInterface } from '../interfaces';
import { VEHICLE_REGISTRATION_EVENT } from '../constants';

@Injectable()
export class VehicleService {
  constructor(
    @InjectModel(VehicleSchemaName)
    private readonly vehicleModel: Model<VehicleModel>,
    private readonly eventDispatcher: EventDispatcher,
  ) {}

  public async findAllByUserId(userId: string): Promise<VehicleInterface[]> {
    return this.vehicleModel.find({
      $or: [{ owner: userId }, { drivers: { $in: [userId] } }],
    });
  }

  public async findById(vehicleId: string): Promise<VehicleModel> {
    return this.vehicleModel.findById(vehicleId);
  }

  public async create(
    userId: string,
    dto: CreateVehicleDto,
  ): Promise<VehicleModel> {
    if (await this.vehicleModel.findOne({ owner: userId })) {
      throw new NotAcceptableException(
        'Only one vehicle per owner allowed for now',
      );
    }

    const vehicle: VehicleModel = await this.vehicleModel.create({
      ...dto,
      drivers: [userId],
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

  public async delete(vehicleId: string): Promise<VehicleModel> {
    return this.vehicleModel.findByIdAndDelete(vehicleId);
  }
}
