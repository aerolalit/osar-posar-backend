import { VehicleTypeEnum } from './../../../common';
import { AvailabilityTypeEnum } from '../enums';
import { Injectable } from '@nestjs/common';
import { VehicleType } from '@googlemaps/google-maps-services-js';

@Injectable()
export class CalendarQuery {
  public static getVehicleCalendarsOverTimeSlot(
    dto: { startTime: Date; endTime: Date; vehicleType: VehicleTypeEnum },
    vehicleIds?: string[],
  ): any {
    const vehicleTypeQuery = dto.vehicleType ? { vehicleType: dto.vehicleType } : {};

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
              AvailabilityTypeEnum.TravellingBack,
            ],
          },
          endTime: {
            $gt: dto.endTime,
          },
          startTime: { $lt: dto.startTime },
          vehicle: vehicleIds ? { $in: vehicleIds } : { $exists: true },
          ...vehicleTypeQuery,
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
          startPoint: { $first: '$startPoint' },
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
          startPoint: true,
          vehicle: true,
          vehicleType: true,
        },
      },
    ];
  }
}
