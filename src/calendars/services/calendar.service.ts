import { MapsService } from './../../maps/services';
import { VehicleService } from './../../vehicles/services';
import { CalendarQuery } from './../queries';
import { BookingModel } from './../../bookings/models';
import { AvailabilityTypeEnum } from '../enums';
import { VehicleModel } from '../../vehicles/models';
import {
  DEFAULT_CALENDAR_PERIOD,
  DEFAULT_INITIAL_CALENDAR_OPEN,
} from '../constants';
import { CalendarInterface } from '../interfaces';
import { CalendarSchemaName } from '../schemas';
import {
  Injectable,
  NotAcceptableException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CalendarModel } from '../models';

@Injectable()
export class CalendarService {
  constructor(
    @InjectModel(CalendarSchemaName)
    private readonly calendarModel: Model<CalendarModel>,
    private readonly vehicleService: VehicleService,
    private readonly mapsService: MapsService,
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

  public async isVehicleAvailable(
    vehicle: VehicleModel,
    startTime: Date,
    endTime: Date,
  ): Promise<boolean> {
    const calendarEntries: CalendarModel[] = await this.calendarModel.aggregate(
      [
        CalendarQuery.getVehicleCalendarsOverTimeSlot(
          {
            endTime,
            startTime,
            vehicleType: vehicle.vehicleType,
          },
          [vehicle.id],
        ),
        ...CalendarQuery.filterBlockedOrBookedVehicles(),
      ],
    );

    return !!calendarEntries.length;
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
      startPoint: vehicle.parkingLoc,
      startTime: new Date(),
      vehicle: vehicle.id,
      vehicleType: vehicle.vehicleType,
    });
  }

  public async bookCalendar(bookingRequest: BookingModel): Promise<void> {
    const vehicleId: string =
      typeof bookingRequest.vehicle === 'string'
        ? bookingRequest.vehicle
        : bookingRequest.vehicle.id;

    const vehicle: VehicleModel = await this.vehicleService.findById(vehicleId);

    if (
      !(await this.isVehicleAvailable(
        vehicle,
        bookingRequest.startTime,
        bookingRequest.endTime,
      ))
    ) {
      throw new NotAcceptableException('This vehicle is not available');
    }

    const calendars: CalendarModel[] = await this.calendarModel.aggregate([
      {
        $match: CalendarQuery.getVehicleCalendarsOverTimeSlot(
          {
            endTime: bookingRequest.endTime,
            startTime: bookingRequest.startTime,
            vehicleType: vehicle.vehicleType,
          },
          [vehicleId],
        ),
      },
      {
        $sort: { startTime: 1 },
      },
    ]);

    await this.splitCalendarsOnBook(calendars, bookingRequest);
  }

  private async splitCalendarsOnBook(
    calendars: CalendarModel[],
    bookingRequest: BookingModel,
  ): Promise<void> {
    if (calendars.length > 2 || calendars.length < 1) {
      throw new InternalServerErrorException('Something went unexpected');
    }
    const cf: CalendarModel = calendars[0]; // calendars first entry
    const cl: CalendarModel =
      calendars.length === 1 ? calendars[0] : calendars[1]; // calendars last entry
    const br: BookingModel = bookingRequest; // rename

    const pickUpTravelTime: number = await this.mapsService.getDuration({
      endPoint: br.startPoint,
      startPoint: cf.startPoint,
      startTime: br.startTime, // is 'departure_time' only required for detecting traffic condition
    });

    const travelBackTime: number = await this.mapsService.getDuration({
      endPoint: cl.startPoint,
      startPoint: br.endPoint,
      startTime: br.endTime,
    });
    const entries: any = [];

    const garageLeavingTime: Date = new Date(
      br.startTime.getTime() - pickUpTravelTime * 1000,
    );
    const garageArriveBackTime: Date = new Date(
      br.endTime.getTime() + travelBackTime * 1000,
    );

    if (garageLeavingTime.getTime() < cf.startTime.getTime()) {
      entries.push({
        availability: AvailabilityTypeEnum.Booked,
        endPoint: br.endPoint,
        endTime: br.endTime,
        startPoint: cf.startPoint,
        startTime: garageLeavingTime,
      });
    } else {
      entries.push({
        availability: cf.availability,
        endPoint: cf.endPoint,
        endTime: garageLeavingTime,
        startPoint: cf.startPoint,
        startTime: cf.startTime,
      });
      entries.push({
        availability: AvailabilityTypeEnum.Booked,
        endPoint: br.endPoint,
        endTime: br.endTime,
        startPoint: br.startPoint,
        startTime: garageLeavingTime,
      });
    }

    if (cl.endTime.getTime() < garageArriveBackTime.getTime()) {
      entries.push({
        availability: AvailabilityTypeEnum.TravellingBack,
        endPoint: cl.endPoint,
        endTime: cl.endTime,
        startPoint: br.endPoint,
        startTime: br.endTime,
      });
    } else {
      entries.push({
        availability: AvailabilityTypeEnum.TravellingBack,
        endPoint: cl.startPoint,
        endTime: garageArriveBackTime,
        startPoint: br.endPoint,
        startTime: br.endTime,
      });
      entries.push({
        availability: cl.availability,
        endPoint: cl.startPoint,
        endTime: cl.endTime,
        startPoint: cl.endPoint,
        startTime: garageArriveBackTime,
      });
    }
    entries.forEach((entry: any): void => {
      entry.vehice = cf.vehicle;
      entry.vehicleType = cf.vehicleType;
    });

    await this.calendarModel.insertMany(entries);
    await this.calendarModel.findByIdAndDelete(cf.id);
    await this.calendarModel.findByIdAndDelete(cl.id);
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
