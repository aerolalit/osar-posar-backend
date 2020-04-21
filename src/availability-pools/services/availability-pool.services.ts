import { VehicleTypeEnum } from './../../../common/enums/vehicle-type.enum';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AvailabilityPoolSchemaName } from './../schemas';
import { AvailabilityPoolModel } from '../models';
import { GeoPointInterface } from '../interfaces';
import { VehicleInterface } from '../../vehicles';

@Injectable()
export class AvailabilityPoolService {
  constructor(
    @InjectModel(AvailabilityPoolSchemaName)
    private readonly availabilityPoolModel: Model<AvailabilityPoolModel>,
  ) {}

  public async findAvailableVehicles(
    startLocation: GeoPointInterface,
    startTime: Date,
    endTime: Date,
    VehicleType: VehicleTypeEnum,
    startPoint: GeoPointInterface,
    endPoint: GeoPointInterface,
  ): Promise<VehicleInterface> {
    return;
  }
}
