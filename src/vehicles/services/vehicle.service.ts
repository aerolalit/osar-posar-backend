import { UpdateVehicleDto } from './../dtos/update-vehicle.dto';
import { CreateVehicleDto } from './../dtos';
import { VehicleModel } from './../models';
import { VehicleSchemaName } from './../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as $ from 'mongo-dot-notation';
import { VehicleInterface } from '../interfaces';

@Injectable()
export class VehicleService {
  constructor(
    @InjectModel(VehicleSchemaName)
    private readonly vehicleModel: Model<VehicleModel>,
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
    return this.vehicleModel.create({ ...dto, owner: userId });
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
