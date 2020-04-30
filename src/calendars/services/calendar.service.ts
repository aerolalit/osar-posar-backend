import { AvailabilityTypeEnum } from '../enums';
import { VehicleModel } from '../../vehicles/models';
import {
  DEFAULT_CALENDAR_PERIOD,
  DEFAULT_INITIAL_CALENDAR_OPEN,
} from '../constants';
import { CalendarInterface } from '../interfaces';
import { CalendarSchemaName } from '../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CalendarModel } from '../models';
import { BookingModel } from '../../bookings/models';

@Injectable()
export class CalendarService {
  constructor(
    @InjectModel(CalendarSchemaName)
    private readonly calendarModel: Model<CalendarModel>,
  ) {}

  public async getVehiclesCalendarEntries(
    vehicleId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<CalendarInterface[]> {
    return this.calendarModel.find({
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
      vehicle: vehicleId,
    });
  }

  public async getDriversCalendarEntries(
    driverId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<CalendarInterface[]> {
    return this.calendarModel.find({
      driver: driverId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  public async getCustomersCalendarEntries(
    customerId: string,
    sTime: Date = this.getDateBefore(),
    eTime: Date = this.getDateAfter(),
  ): Promise<CalendarInterface[]> {
    return this.calendarModel.find({
      customer: customerId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  public async updateDriverToVehicle(vehicle: VehicleModel): Promise<void> {
    await this.calendarModel.updateMany(
      {
        vehicle: vehicle.id,
      },
      { driver: vehicle.driver },
    );
  }

  public async isVehicleAvailable(
    vehicleId: string,
    startTime: Date,
    endTime: Date,
  ): Promise<boolean> {
    return !!(await this.calendarModel.findOne({
      endTime: { $gt: endTime },
      startTime: { $lt: startTime },
      vehicle: vehicleId,
    }));
  }

  public async deleteVehicleCalendar(vehicle: VehicleModel): Promise<void> {
    // TODO: Add checks if  vehicle has any booking in future

    await this.calendarModel.findOneAndDelete({ vehicle: vehicle.id });
  }

  public async createVehicleCalendar(
    vehicle: VehicleModel,
    months: number = DEFAULT_INITIAL_CALENDAR_OPEN,
  ): Promise<CalendarInterface> {
    return this.calendarModel.create({
      availability: AvailabilityTypeEnum.Available,
      endTime: this.getDateAfter(months),
      owner: vehicle.owner,
      startLocation: vehicle.parkingLoc,
      startTime: new Date(),
      vehicle: vehicle.id,
      vehicleType: vehicle.vehicleType,
    });
  }

  private getDateBefore(
    months: number = DEFAULT_CALENDAR_PERIOD,
    now: Date = new Date(),
  ): Date {
    return new Date(now.getFullYear(), now.getMonth() - months, now.getDay());
  }
  private getDateAfter(
    months: number = DEFAULT_CALENDAR_PERIOD,
    now: Date = new Date(),
  ): Date {
    return new Date(now.getFullYear(), now.getMonth() + months, now.getDay());
  }
}
