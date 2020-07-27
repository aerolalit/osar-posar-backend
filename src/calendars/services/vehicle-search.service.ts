import { CalendarQuery } from './../queries';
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

@Injectable()
export class VehicleSearchService {
  constructor(
    @InjectModel(CalendarSchemaName)
    private readonly calendarModel: Model<CalendarModel>,
    private readonly vehicleService: VehicleService,
  ) {}

  /**
   *
   * @param dto
   * @param distace  in meters
   */
  public async findAvailableVehicles(
    dto: VehicleSearchDto,
    travelDistance: number,
  ): Promise<VehicleSearchResultInterface[]> {
    let results: VehicleSearchResultInterface[];
    if (dto.startTime.getTime() < this.addHours(new Date(), INSTANT_SEARCH_HOURS).getTime()) {
      results = await this.findInstantlyAvailableNearbyVehicles(dto);
    } else {
      results = await this.calendarModel.aggregate([
        {
          $geoNear: {
            distanceField: 'distance',
            key: 'startPoint',
            near: dto.startPoint,
            query: CalendarQuery.getVehicleCalendarsOverTimeSlot(dto),
            spherical: true,
          },
        },
        ...CalendarQuery.filterBlockedOrBookedOrUnlistedVehicles(),
        {
          $sort: { distance: 1 },
        },
      ]);
    }

    for (let i: number = 0; i < results.length - 1; i++) {
      results[i].estimatedFare = await this.vehicleService.getFare(
        results[i].vehicle,
        travelDistance,
      );
    }

    return results;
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

    const results: VehicleSearchResultInterface[] = await this.calendarModel.aggregate([
      {
        $match: CalendarQuery.getVehicleCalendarsOverTimeSlot(dto, vehicleIds),
      },
      ...CalendarQuery.filterBlockedOrBookedOrUnlistedVehicles(),
    ]);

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
