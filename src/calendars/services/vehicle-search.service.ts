import { VehicleSearchDto } from './../dtos';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CalendarSchemaName } from '../schemas';
import { CalendarModel } from '../models';
import { Model } from 'mongoose';
import { AvailabilityTypeEnum } from '../enums';

@Injectable()
export class VehicleSearchService {
  constructor(
    @InjectModel(CalendarSchemaName)
    private readonly calendarModel: Model<CalendarModel>,
  ) {}

  public async findAvailableVehicles(dto: VehicleSearchDto): Promise<any[]> {
    return this.calendarModel.aggregate([
      {
        $geoNear: {
          distanceField: 'distance',
          key: 'startLocation',
          near: dto.startPoint,
          query: {
            availability: {
              $in: [
                AvailabilityTypeEnum.Available,
                AvailabilityTypeEnum.PartiallyAvailable,
              ],
            },
            endTime: {
              $gt: dto.endTime,
            },
            startTime: { $lt: dto.startTime },
            vehicleType: dto.vehicleType,
          },
          spherical: true,
        },
      },
      {
        $sort: { distance: 1 },
      },
      {
        $project: {
          _id: false,
          distance: true,
          driver: true,
          owner: true,
          vehicle: true,
        },
      },
    ]);
  }
}
