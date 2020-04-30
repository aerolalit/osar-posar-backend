import { VehicleSearchResultInterface } from './../interfaces';
import { VehicelDistanceInterface } from '../../vehicles/interfaces';
import { INSTANT_SEARCH_HOURS } from './../constants';
import { VehicleService } from './../../vehicles/services';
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
    private readonly vehicleService: VehicleService,
  ) {}

  public async findAvailableVehicles(
    dto: VehicleSearchDto,
  ): Promise<VehicleSearchResultInterface[]> {
    if (
      dto.startTime.getTime() <
      this.addHours(new Date(), INSTANT_SEARCH_HOURS).getTime()
    ) {
      return this.findInstantlyAvailableNearbyVehicles(dto);
    }

    return this.calendarModel.aggregate([
      {
        $geoNear: {
          distanceField: 'distance',
          key: 'startLocation',
          near: dto.startPoint,
          query: {
            $or: [
              {
                $or: [
                  { startTime: { $gte: dto.startTime, $lt: dto.endTime } },
                  { endTime: { $gt: dto.startTime, $lte: dto.endTime } },
                ],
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
                vehicleType: dto.vehicleType,
              },
            ],
          },
          spherical: true,
        },
      },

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
        $sort: { distance: 1 },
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
    ]);
  }

  private async findInstantlyAvailableNearbyVehicles(
    dto: VehicleSearchDto,
  ): Promise<VehicleSearchResultInterface[]> {
    const nearbyVehicles: VehicelDistanceInterface[] = await this.vehicleService.searchRecentlyUpdatedNearbyVehicles(
      dto,
    );

    const vehicleIds: string[] = nearbyVehicles.map(
      (_vehicle: VehicelDistanceInterface): string => _vehicle._id,
    );

    const distanceMap: Map<string, number> = new Map<string, number>();
    nearbyVehicles.forEach(
      (_vehicle: VehicelDistanceInterface): Map<string, number> =>
        distanceMap.set(_vehicle._id, _vehicle.distance),
    );

    const results: VehicleSearchResultInterface[] = await this.calendarModel.aggregate(
      [
        {
          $match: {
            availability: AvailabilityTypeEnum.Available,
            endTime: {
              $gt: dto.endTime,
            },
            startTime: { $lt: dto.startTime },
            vehicle: { $in: vehicleIds },
            vehicleType: dto.vehicleType,
          },
        },
        {
          $project: {
            _id: false,
            driver: true,
            owner: true,
            vehicle: true,
          },
        },
      ],
    );

    for (const result of results) {
      result.distance = distanceMap.get(result.vehicle);
    }

    return results;
  }

  private addHours(date: Date, hours: number): Date {
    const dt: Date = new Date(date);

    return new Date(dt.setHours(dt.getHours() + hours));
  }
}
