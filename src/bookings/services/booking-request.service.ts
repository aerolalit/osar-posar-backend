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
import { ConversationService, MessageService } from '../../../src/chats/services';
import { ConversationModel } from '../../../src/chats/models';
import { CalendarModel } from '../../calendars/models';
import { NotificationService } from '../../notifications/services';
import { UserModel, UserService } from '../../users';

@Injectable()
export class BookingService {
  constructor(
    @InjectModel(BookingSchemaName)
    private readonly bookingModel: Model<BookingModel>,
    private readonly calendarService: CalendarService,
    private readonly vehicleService: VehicleService,
    private readonly transactionService: TransactionService,
    private readonly conversationService: ConversationService,
    private readonly messageService: MessageService,
    private readonly notificationService: NotificationService,
    private readonly userService: UserService,
  ) {}

  public async getCustomerBooking(
    customerId: string,
    vehicleIds: string[],
  ): Promise<BookingModel[]> {
    return this.bookingModel
      .find({ customer: customerId, vehicle: { $in: vehicleIds } })
      .sort({ updatedAt: -1 });
  }

  public async createRequest(
    dto: BookingRequestDto,
    vehicle: VehicleModel,
    customerId: string,
  ): Promise<BookingModel> {
    const fare: number = await this.vehicleService.getFare(vehicle._id, dto.journeyDistance);

    const booking: BookingModel = await this.bookingModel.findOne({
      startTime: dto.startTime,
      startPoint: dto.startPoint,
      endPoint: dto.endPoint,
      customer: customerId,
      vehicle: vehicle._id,
    });

    if (booking) {
      throw new NotAcceptableException('Booking request already registered.');
    }

    await this.createSystemMessage(vehicle._id, customerId, customerId, BookingStatusEnum.Pending);

    const customer: UserModel = await this.userService.findOneById(customerId);

    await this.notificationService.sendNotification(
      [vehicle.owner, vehicle.driver],
      'New Booking!!!',
      `You received a new booking from ${customer.fullName()}. Accept or Reject Now?`,
    );

    return this.bookingModel.create({
      ...dto,
      customer: customerId,
      fare,
      status: BookingStatusEnum.Pending,
      vehicle: vehicle._id,
    });
  }

  public async declineRequest(bookingRequest: BookingModel, userId: string): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Pending) {
      throw new NotAcceptableException('This booking request is not in declinable anymore.');
    }

    await this.createSystemMessage(
      bookingRequest.vehicle,
      bookingRequest.customer,
      userId,
      BookingStatusEnum.Declined,
    );

    const vehicle: VehicleModel = await this.vehicleService.findById(bookingRequest.vehicle);

    await this.notificationService.sendNotification(
      bookingRequest.customer,
      'Request Declined!',
      `Your booking Request for ${vehicle.name} was declined`,
    );

    return this.bookingModel.findByIdAndUpdate(
      bookingRequest.id,
      {
        status: BookingStatusEnum.Declined,
      },
      { new: true },
    );
  }

  public async acceptRequest(
    bookingRequest: BookingModel,
    accepterId: string,
  ): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Pending) {
      throw new NotAcceptableException('This booking request is not in acceptable anymore.');
    }
    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      bookingRequest.vehicle,
      bookingRequest.customer,
      accepterId,
      BookingStatusEnum.Accepted,
    );

    const vehicle: VehicleModel = await this.vehicleService.findById(bookingRequest.vehicle);

    await this.notificationService.sendNotification(
      bookingRequest.customer,
      'Request Accepted!',
      `Your booking Request for ${vehicle.name} was Accepted`,
    );

    return this.bookingModel.findByIdAndUpdate(
      bookingRequest.id,
      {
        status: BookingStatusEnum.Accepted,
      },
      { new: true },
    );
  }

  public async book(bookingRequest: BookingModel, userId: string): Promise<BookingModel> {
    if (bookingRequest.status !== BookingStatusEnum.Accepted) {
      throw new NotAcceptableException('This booking request is not valid anymore');
    }
    if (bookingRequest.startTime.getTime() < new Date().getTime() + 1) {
      await this.bookingModel.findByIdAndUpdate(bookingRequest._id, {
        status: BookingStatusEnum.Expried,
      });
      throw new NotAcceptableException('Booking Request is already expired');
    }

    await this.calendarService.bookCalendar(bookingRequest);
    bookingRequest = await this.bookingModel.findByIdAndUpdate(bookingRequest._id, {
      status: BookingStatusEnum.Booked,
    });

    const vehicle: VehicleModel = await this.vehicleService.findById(bookingRequest.vehicle);
    const customer: UserModel = await this.userService.findOneById(bookingRequest.customer);
    await this.transactionService.createTransactionsOnVehicleBook(bookingRequest, vehicle.owner);

    await this.inValidateBookingRequests(
      bookingRequest.vehicle,
      bookingRequest.startTime,
      bookingRequest.endTime,
    );

    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      bookingRequest.vehicle,
      bookingRequest.customer,
      userId,
      BookingStatusEnum.Booked,
    );

    await this.notificationService.sendNotification(
      [vehicle.owner, vehicle.driver],
      'New Booking!',
      `You received a new booking from ${customer.fullName()}`,
    );

    return bookingRequest;
  }

  public async cancelBooking(booking: BookingModel, userId: string): Promise<BookingModel> {
    if (
      booking.status !== BookingStatusEnum.Booked ||
      booking.endTime.getTime() < new Date().getTime()
    ) {
      throw new NotAcceptableException("This booking can't be cancelled");
    }

    booking = await this.bookingModel.findByIdAndUpdate(
      booking._id,
      { status: BookingStatusEnum.Cancelled },
      { new: true },
    );
    await this.calendarService.unBookCalendar(booking);

    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      booking.vehicle,
      booking.customer,
      userId,
      BookingStatusEnum.Cancelled,
    );
    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const notificationReciverIds: string[] =
      userId === booking.customer ? [vehicle.owner, vehicle.driver] : [booking.customer];

    const user: UserModel = await this.userService.findOneById(userId);

    await this.notificationService.sendNotification(
      notificationReciverIds,
      'Booking Cancelled!',
      `${user.fullName()} cancelled booking for  ${vehicle.name}`,
    );

    return booking;
  }

  public async leaveToPickUp(booking: BookingModel, userId: string): Promise<BookingModel> {
    if (booking.status !== BookingStatusEnum.Booked) {
      throw new NotAcceptableException('The vehicle is either not yet booked or already completed');
    }

    booking = await this.bookingModel.findByIdAndUpdate(
      booking._id,
      {
        status: BookingStatusEnum.LeftForPickUp,
      },
      { new: true },
    );

    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      booking.vehicle,
      booking.customer,
      userId,
      BookingStatusEnum.LeftForPickUp,
    );
    const vehicle: VehicleModel = await this.vehicleService.findById(booking.vehicle);

    const user: UserModel = await this.userService.findOneById(userId);

    await this.notificationService.sendNotification(
      booking.customer,
      `${vehicle.name}`,
      `${user.fullName()}  left for service`,
    );

    return booking;
  }

  public async pickUp(booking: BookingModel, userId: string): Promise<BookingModel> {
    if (![BookingStatusEnum.LeftForPickUp, BookingStatusEnum.Booked].includes(booking.status)) {
      throw new NotAcceptableException('The vehicle is either not yet booked or already completed');
    }

    booking = await this.bookingModel.findByIdAndUpdate(
      booking._id,
      {
        status: BookingStatusEnum.PickedUp,
      },
      { new: true },
    );

    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      booking.vehicle,
      booking.customer,
      userId,
      BookingStatusEnum.PickedUp,
    );

    return booking;
  }

  public async completeBooking(booking: BookingModel, userId: string): Promise<BookingModel> {
    if (booking.status !== BookingStatusEnum.PickedUp) {
      throw new NotAcceptableException('The customer is not picked up yet');
    }

    booking = await this.bookingModel.findByIdAndUpdate(
      booking._id,
      {
        status: BookingStatusEnum.Completed,
      },
      { new: true },
    );
    await this.transactionService.executeTransactionOnBookingCompletion(booking);

    // ------------SYSTEM MESSAGE and NOTIFICATION ----------- //
    await this.createSystemMessage(
      booking.vehicle,
      booking.customer,
      userId,
      BookingStatusEnum.Completed,
    );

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

  public async findBooking(vehicleId: string, calendar: CalendarModel): Promise<BookingModel> {
    return this.bookingModel.findOne({
      vehicle: vehicleId,
      status: BookingStatusEnum.Booked,
      $or: [
        {
          startTime: { $lte: calendar.startTime },
          endTime: { $gte: calendar.endTime },
        },
        {
          startTime: { $gte: calendar.startTime },
          endTime: { $lte: calendar.endTime },
        },
        {
          startTime: { $lte: calendar.startTime },
          endTime: { $gt: calendar.startTime },
        },
        {
          startTime: { $lt: calendar.endTime },
          endTime: { $gte: calendar.endTime },
        },
      ],
    });
  }

  private async createSystemMessage(
    vehicleId: string,
    customerId: string,
    senderId: string,
    systemMessage: string,
  ): Promise<void> {
    const vehicle: VehicleModel = await this.vehicleService.findById(vehicleId);

    let conversation: ConversationModel = await this.conversationService.findOne(
      vehicle._id,
      vehicle.owner,
      customerId,
    );

    if (!conversation) {
      conversation = await this.conversationService.create(vehicle._id, vehicle.owner, customerId);
    }

    const IS_SYSTEM_MSG: boolean = true;

    await this.messageService.create(conversation._id, systemMessage, senderId, IS_SYSTEM_MSG);
  }
}
