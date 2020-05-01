import { AvailabilityTypeEnum } from '../enums';
import { VehicleSearchDto } from '../dtos/vehicle-search.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CalendarQuery {
  public static getVehicleCalendarsOverTimeSlot(
    dto: VehicleSearchDto,
    vehicleIds?: string[],
  ): any {
    return {
      $or: [
        {
          $or: [
            { startTime: { $gte: dto.startTime, $lt: dto.endTime } },
            { endTime: { $gt: dto.startTime, $lte: dto.endTime } },
          ],
          vehicle: vehicleIds ? { $in: vehicleIds } : { $exists: true },
          vehicleType: dto.vehicleType,
        },
        {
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
          vehicle: vehicleIds ? { $in: vehicleIds } : { $exists: true },
          vehicleType: dto.vehicleType,
        },
      ],
    };
  }

  public static filterBlockedOrBookedVehicles(): any {
    return [
      {
        $group: {
          _id: '$vehicle',
          availabilities: { $addToSet: '$availability' },
          availability: { $first: '$availability' },
          distance: { $first: '$distance' },
          startLocation: { $first: '$startLocation' },
          vehicle: { $first: '$vehicle' },
          vehicleType: { $first: '$vehicleType' },
        },
      },
      {
        $match: {
          availabilities: {
            $nin: [AvailabilityTypeEnum.Booked, AvailabilityTypeEnum.Blocked],
          },
        },
      },
      {
        $project: {
          _id: false,
          availability: true,
          distance: true,
          startLocation: true,
          vehicle: true,
          vehicleType: true,
        },
      },
    ];
  }
}
