import { AvailabilityTypeEnum } from './../enums';
import { VehicleModel } from './../../vehicles/models';
import {
  DEFAULT_CALEDAR_PERIOD,
  DEFAULT_INITIAL_CALENDAR_OPEN,
} from './../constants';
import { AvailabilityPoolInterface } from './../interfaces';
import { AvailabilityPoolSchemaName } from './../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AvailabilityPoolModel } from '../models';

@Injectable()
export class CalendarService {
  constructor(
    @InjectModel(AvailabilityPoolSchemaName)
    private readonly availabilityPoolModel: Model<AvailabilityPoolModel>,
  ) {}

  public async getVehiclesCalendarEntries(
    vehicleId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
      vehicle: vehicleId,
    });
  }

  public async getDriversCalendarEntries(
    driverId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      driver: driverId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  public async getCustomersCalendarEntries(
    customerId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      customer: customerId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  public async createDriversCalendar(
    driverId: string,
    months: number = DEFAULT_INITIAL_CALENDAR_OPEN,
  ): Promise<AvailabilityPoolInterface> {
    return this.availabilityPoolModel.create({
      availability: AvailabilityTypeEnum.Available,
      driver: driverId,
      endTime: this.getDateAfter(months),
      startTime: new Date(),
    });
  }

  public async createVehicleCalendar(
    vehicle: VehicleModel,
    months: number = DEFAULT_INITIAL_CALENDAR_OPEN,
  ): Promise<AvailabilityPoolInterface> {
    return this.availabilityPoolModel.create({
      availability: AvailabilityTypeEnum.Available,
      endTime: this.getDateAfter(months),
      loc: vehicle.parkingLoc,
      startTime: new Date(),
      vehicle: vehicle.id,
      vehicleType: vehicle.vehicleType,
    });
  }

  private getDateBefore(
    months: number = DEFAULT_CALEDAR_PERIOD,
    now: Date = new Date(),
  ): Date {
    return new Date(now.getFullYear(), now.getMonth() - months, now.getDay());
  }
  private getDateAfter(
    months: number = DEFAULT_CALEDAR_PERIOD,
    now: Date = new Date(),
  ): Date {
    return new Date(now.getFullYear(), now.getMonth() + months, now.getDay());
  }
}
