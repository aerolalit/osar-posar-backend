import { UserModel } from './../../users/models/user.model';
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

  public async linkDriverToVehicleCalendar(
    vehicle: VehicleModel,
    driver: UserModel,
  ): Promise<void> {
    await this.availabilityPoolModel.updateMany(
      {
        vehicle: vehicle.id,
      },
      { driver: driver.id },
    );
  }

  public async unlinkDriverToVehicleCalendar(
    vehicle: VehicleModel,
  ): Promise<void> {
    await this.availabilityPoolModel.updateMany(
      {
        vehicle: vehicle.id,
      },
      { driver: null },
    );
  }

  public async createVehicleCalendar(
    vehicle: VehicleModel,
    months: number = DEFAULT_INITIAL_CALENDAR_OPEN,
  ): Promise<AvailabilityPoolInterface> {
    return this.availabilityPoolModel.create({
      availability: AvailabilityTypeEnum.Available,
      endTime: this.getDateAfter(months),
      loc: vehicle.parkingLoc,
      owner: vehicle.owner,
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
