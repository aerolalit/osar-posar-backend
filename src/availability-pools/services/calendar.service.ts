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
    sTime: Date = this.getDate3MonthBefore(),
    eTime: Date = this.getDate3MonthAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
      vehicle: vehicleId,
    });
  }

  public async getDriversCalendarEntries(
    driverId: string,
    sTime: Date = this.getDate3MonthBefore(),
    eTime: Date = this.getDate3MonthAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      driver: driverId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  public async getCustomersCalendarEntries(
    customerId: string,
    sTime: Date = this.getDate3MonthBefore(),
    eTime: Date = this.getDate3MonthAfter(),
  ): Promise<AvailabilityPoolInterface[]> {
    return this.availabilityPoolModel.find({
      customer: customerId,
      endTime: { $gte: sTime },
      startTime: { $lte: eTime },
    });
  }

  private getDate3MonthBefore(now: Date = new Date()): Date {
    return new Date(now.getFullYear(), now.getMonth() - 3, now.getDay());
  }
  private getDate3MonthAfter(now: Date = new Date()): Date {
    return new Date(now.getFullYear(), now.getMonth() + 3, now.getDay());
  }
}
