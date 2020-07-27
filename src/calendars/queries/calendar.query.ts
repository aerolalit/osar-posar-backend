import { VehicleTypeEnum } from './../../../common';
import { AvailabilityTypeEnum } from '../enums';
import { Injectable } from '@nestjs/common';
import { VehicleType } from '@googlemaps/google-maps-services-js';
import { VehicleStatusEnum, VehicleSchemaName } from 'src/vehicles';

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

  public static filterBlockedOrBookedOrUnlistedVehicles(): any {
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
        $lookup: {
          from: 'vehicles',
          localField: 'vehicle',
          foreignField: '_id',
          as: 'vehicle_doc',
        },
      },
      {
        $match: {
          availabilities: {
            $nin: [AvailabilityTypeEnum.Booked, AvailabilityTypeEnum.Blocked],
          },
          'vehicle_doc.status': VehicleStatusEnum.Listed,
        },
      },
      {
        $project: {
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
