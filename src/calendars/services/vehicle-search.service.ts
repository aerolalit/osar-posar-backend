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
        $match: {
          availability: {
            $in: [
              AvailabilityTypeEnum.Available,
              AvailabilityTypeEnum.PartiallyAvailable,
            ],
          },
          endTime: { $gt: dto.endTime },
          startTime: { $lt: dto.startTime },
          vehicleType: dto.vehicleType,
        },
      },
      {
        $project: {
          _id: false,
          driver: true,
          owner: true,
          vehicle: 1,
        },
      },
    ]);
  }
}
