import { MapsService } from './../../maps/services';
import { VehicleService } from './../../vehicles/services';
import { CalendarQuery } from './../queries';
import { BookingModel } from './../../bookings/models';
import { AvailabilityTypeEnum } from '../enums';
import { VehicleModel } from '../../vehicles/models';
import { DEFAULT_CALENDAR_PERIOD, DEFAULT_INITIAL_CALENDAR_OPEN } from '../constants';
import { CalendarInterface } from '../interfaces';
import { CalendarSchemaName } from '../schemas';
import { Injectable, NotAcceptableException, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CalendarModel } from '../models';
import { GeoPointInterface } from '../../../common';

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

  public async isVehicleAvailable(
    vehicle: VehicleModel,
    startTime: Date,
    endTime: Date,
  ): Promise<boolean> {
    const calendarEntries: CalendarModel[] = await this.calendarModel.aggregate([
      {
        $match: CalendarQuery.getVehicleCalendarsOverTimeSlot(
          {
            endTime,
            startTime,
            vehicleType: vehicle.vehicleType,
          },
          [vehicle.id],
        ),
      },
      ...CalendarQuery.filterBlockedOrBookedOrUnlistedVehicles(),
    ]);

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

  public async unBookCalendar(booking: BookingModel): Promise<void> {
    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);
    const calendars: CalendarModel[] = await this.calendarModel.aggregate([
      {
        $match: {
          endTime: { $gte: booking.startTime },
          vehicle: booking.vehicle,
        },
      },
      {
        $sort: { startTime: 1 },
      },
      {
        $limit: 2,
      },
    ]);

    await this.calendarModel.create({
      availability: AvailabilityTypeEnum.Available,
      endTime:
        calendars[1].availability === AvailabilityTypeEnum.TravellingBack
          ? calendars[1].endTime
          : calendars[0].endTime,
      startPoint: vehicle.parkingLoc,
      startTime: calendars[0].startTime,
      vehicle: booking.vehicle,
      vehicleType: vehicle.vehicleType,
    });

    await this.calendarModel.findByIdAndDelete(calendars[0]._id);
    if (calendars[1].availability === AvailabilityTypeEnum.TravellingBack) {
      await this.calendarModel.findByIdAndDelete(calendars[1]._id);
    }

    // TODO call script to combine different availabilit slots
  }

  public async bookCalendar(bookingRequest: BookingModel): Promise<void> {
    const vehicle: VehicleModel = await this.vehicleService.findById(bookingRequest.vehicle);

    if (
      !(await this.isVehicleAvailable(vehicle, bookingRequest.startTime, bookingRequest.endTime))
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
          [bookingRequest.vehicle],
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
    const cl: CalendarModel = calendars.length === 1 ? calendars[0] : calendars[1]; // calendars last entry
    const br: BookingModel = bookingRequest; // rename

    const pickUpTravelTime: number = await this.mapsService.getDuration({
      endPoint: br.startPoint,
      startPoint: cf.startPoint,
      startTime: br.startTime, // is 'departure_time' only required for detecting traffic condition
    });
    const travelBackEndPoint: GeoPointInterface =
      cl.availability === AvailabilityTypeEnum.TravellingBack ? cl.endPoint : cl.startPoint;
    // if the vehicle is travelling back it should return to cl.endpoint after service

    const travelBackTime: number = await this.mapsService.getDuration({
      endPoint: travelBackEndPoint,
      startPoint: br.endPoint,
      startTime: br.endTime,
    });

    const entries: any = [];

    const garageLeavingTime: Date = new Date(br.startTime.getTime() - pickUpTravelTime * 1000);
    const garageArriveBackTime: Date = new Date(br.endTime.getTime() + travelBackTime * 1000);

    if (garageLeavingTime.getTime() < cf.startTime.getTime()) {
      entries.push({
        availability: AvailabilityTypeEnum.Booked,
        endPoint: br.endPoint,
        endPointAddress: br.endPointAddress,
        endTime: br.endTime,
        startPoint: cf.startPoint,
        startPointAddress: br.startPointAddress,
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
        endPointAddress: br.endPointAddress,
        endTime: br.endTime,
        startPoint: br.startPoint,
        startPointAddress: br.startPointAddress,
        startTime: garageLeavingTime,
      });
    }

    if (
      cl.endTime.getTime() < garageArriveBackTime.getTime() ||
      cl.availability === AvailabilityTypeEnum.TravellingBack
    ) {
      if (br.endTime.getTime() !== cl.endTime.getTime()) {
        entries.push({
          availability: AvailabilityTypeEnum.TravellingBack,
          endPoint: travelBackEndPoint,
          endTime: cl.endTime,
          startPoint: br.endPoint,
          startTime: br.endTime,
        });
      }
    } else {
      entries.push({
        availability: AvailabilityTypeEnum.TravellingBack,
        endPoint: travelBackEndPoint,
        endTime: garageArriveBackTime,
        startPoint: br.endPoint,
        startTime: br.endTime,
      });
      entries.push({
        availability: cl.availability,
        endPoint: cl.startPoint,
        endTime: cl.endTime,
        startPoint: cl.startPoint,
        startTime: garageArriveBackTime,
      });
    }
    entries.forEach((entry: any): void => {
      entry.vehicle = cf.vehicle;
      entry.vehicleType = cf.vehicleType;
    });

    await this.calendarModel.insertMany(entries);
    await this.calendarModel.findByIdAndDelete(cf._id);
    await this.calendarModel.findByIdAndDelete(cl._id);
  }

  private getDateBefore(months: number = DEFAULT_CALENDAR_PERIOD, now: Date = new Date()): Date {
    return new Date(now.getFullYear(), now.getMonth() - months, now.getDay());
  }

  private getDateAfter(months: number = DEFAULT_CALENDAR_PERIOD, now: Date = new Date()): Date {
    return new Date(now.getFullYear(), now.getMonth() + months, now.getDay());
  }
}
