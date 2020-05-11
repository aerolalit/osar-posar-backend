import { VehicleModel } from './../../vehicles/models';
import { TransactionService } from './../../transactions/services';
import { VehicleService } from './../../vehicles';
import { CalendarService } from './../../calendars';
import { BookingStatusEnum } from '../enums';
import { BookingRequestDto } from '../dtos';
import { BookingSchemaName } from '../schemas';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BookingModel } from '../models';

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(BookingSchemaName)
    private readonly bookingModel: Model<BookingModel>,
    private readonly calendarService: CalendarService,
    private readonly vehicleService: VehicleService,
    private readonly transactionService: TransactionService,
  ) {}

  public async createRequest(
    dto: BookingRequestDto,
    vehicleId: string,
    customerId: string,
  ): Promise<BookingModel> {
    const fare: number = await this.vehicleService.getFare(vehicleId, dto.journeyDistance);

    return this.bookingModel.create({
      ...dto,
      customer: customerId,
      fare,
      status: BookingStatusEnum.Pending,
      vehicle: vehicleId,
    });
  }

  public async declineRequest(bookingRequest: BookingModel): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Pending) {
      throw new NotAcceptableException('This booking request is not in declinable anymore.');
    }

    return this.bookingModel.findByIdAndUpdate(
      bookingRequest.id,
      {
        status: BookingStatusEnum.Declined,
      },
      { new: true },
    );
  }

  public async acceptRequest(bookingRequest: BookingModel): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Pending) {
      throw new NotAcceptableException('This booking request is not in acceptable anymore.');
    }

    return this.bookingModel.findByIdAndUpdate(
      bookingRequest.id,
      {
        status: BookingStatusEnum.Accepted,
      },
      { new: true },
    );
  }

  public async book(bookingRequest: BookingModel): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Accepted) {
      throw new NotAcceptableException('This booking request is not valid anymore');
    }
    if (bookingRequest.startTime.getTime() < new Date().getTime() + 1) {
      bookingRequest.status = BookingStatusEnum.Expried;
      bookingRequest.save();
      throw new NotAcceptableException('Booking Request is already expired');
    }

    await this.calendarService.bookCalendar(bookingRequest);
    bookingRequest.status = BookingStatusEnum.Booked;
    bookingRequest.save();

    const vehicle: VehicleModel = await this.vehicleService.findById(bookingRequest.vehicle);

    await this.transactionService.createTransactionsOnVehicleBook(bookingRequest, vehicle.owner);

    await this.inValidateBookingRequests(
      bookingRequest.vehicle,
      bookingRequest.startTime,
      bookingRequest.endTime,
    );

    return bookingRequest;
  }

  public async cancelBooking(booking: BookingModel): Promise<BookingModel> {
    if (
      booking.status !== BookingStatusEnum.Booked ||
      booking.endTime.getTime() < new Date().getTime()
    ) {
      throw new NotAcceptableException("This booking can't be cancelled");
    }
    booking.status = BookingStatusEnum.Cancelled;
    booking.save();
    await this.calendarService.unBookCalendar(booking);

    return booking;
  }

  public async inValidateBookingRequests(
    vehicleId: string,
    startTime: Date,
    endTime: Date,
  ): Promise<void> {
    await this.bookingModel.updateMany(
      {
        $or: [
          {
            endTime: { $gte: endTime },
            startTime: { $lte: startTime },
          },
          {
            $or: [
              { startTime: { $gte: startTime, $lt: endTime } },
              { endTime: { $gt: startTime, $lte: endTime } },
            ],
          },
        ],
        status: {
          $in: [BookingStatusEnum.Accepted, BookingStatusEnum.Pending],
        },
        vehicle: vehicleId,
      },
      { status: BookingStatusEnum.NotPossible },
    );
  }

  public async getBookings(vehicleIds: string[]): Promise<BookingModel[]> {
    return this.bookingModel.aggregate([
      {
        $match: { vehicle: { $in: vehicleIds } },
      },
      {
        $sort: { createdAt: 1 },
      },
    ]);
  }
}
