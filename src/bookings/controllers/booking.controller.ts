import { MapsService, DistanceDurationInterface } from './../../maps';
import { FastifyRequest } from 'fastify';
import {
  Controller,
  Post,
  Body,
  NotAcceptableException,
  UseGuards,
  Get,
  Req,
  Patch,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
  RolesEnum,
  ParamModel,
  Roles,
  AbstractController,
  UserTokenInterface,
  PermissionInterface,
  UserRoleInterface,
  JwtAuthGuard,
  User,
  AccessTokenPayload,
} from '../../../lib';
import { BookingBookVoter, BookingCancelVoter } from './../voters';
import { BookingSchemaName } from './../schemas';
import { BookingModel } from './../models';
import { VehicleModel } from '../../vehicles/models';
import { CalendarService } from '../../calendars/services';
import { BookingRequestDto } from '../dtos';
import { BookingService } from '../services';
import { VehicleSchemaName } from '../../vehicles';
import { UserSchemaName, UserModel } from '../../users';

@ApiTags('Booking / Requests')
@Controller()
@UseGuards(JwtAuthGuard)
export class BookingController extends AbstractController {
  constructor(
    private readonly bookingService: BookingService,
    private readonly calendarService: CalendarService,
    private readonly mapsService: MapsService,
  ) {
    super();
  }

  @Get('bookings')
  @Roles(RolesEnum.user, RolesEnum.owner)
  public async getAllRequests(@User() userToken: UserTokenInterface): Promise<BookingModel[]> {
    const vehicleIds: Set<string> = new Set<string>();

    userToken.roles.forEach((role: UserRoleInterface): void => {
      role.permissions.forEach((permission: PermissionInterface): void => {
        vehicleIds.add(permission.vehicleId);
      });
    });

    return this.bookingService.getBookings(Array.from(vehicleIds));
  }

  @Get('bookings/customer/:customerId')
  @Roles(RolesEnum.user)
  public async getAllBookingofCustomer(
    @User() userToken: AccessTokenPayload,
    @ParamModel(':customerId', UserSchemaName) customer: UserModel,
  ): Promise<BookingModel[]> {
    return this.bookingService.getCustomerBooking(customer._id, userToken.getAllVehicleIds());
  }

  @Get('bookings/vehicle/:vehicleId')
  @Roles(RolesEnum.user)
  public async getAllBookingOfVehicle(
    @User() userToken: UserTokenInterface,
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
  ): Promise<BookingModel[]> {
    return this.bookingService.getCustomerBooking(userToken.id, [vehicle._id]);
  }

  @Post('vehicle/:vehicleId/request-booking')
  @Roles(RolesEnum.user)
  public async requestBooking(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: BookingRequestDto,
    @User() userToken: UserTokenInterface,
  ): Promise<any> {
    const distDur: DistanceDurationInterface = await this.mapsService.getDistanceDuration(dto);
    dto.journeyDistance = distDur.distance;
    dto.journeyTime = distDur.duration;
    dto.calcAndSetEndTime();

    if (await this.calendarService.isVehicleAvailable(vehicle, dto.startTime, dto.endTime)) {
      return this.bookingService.createRequest(dto, vehicle, userToken.id);
    } else {
      throw new NotAcceptableException('Vehicle not available in the given time slot');
    }
  }

  @Roles(RolesEnum.driver, RolesEnum.owner)
  @Patch('vehicle/:vehicleId/decline/:bookingRequestId')
  public async declineRequest(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    return this.bookingService.declineRequest(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/accept/:bookingRequestId')
  @Roles(RolesEnum.driver, RolesEnum.owner)
  public async acceptRequest(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    return this.bookingService.acceptRequest(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/book/:bookingRequestId')
  @Roles(RolesEnum.user)
  public async book(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @Req() request: FastifyRequest,
    @User() user: UserTokenInterface,
  ): Promise<any> {
    await this.denyAccessUnlessGranted(BookingBookVoter.BOOK, booking, request);

    return this.bookingService.book(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/cancel/:bookingRequestId')
  @Roles(RolesEnum.user)
  public async cancelBooking(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @Req() request: FastifyRequest,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    await this.denyAccessUnlessGranted(BookingCancelVoter.CANCEL, booking, request);

    return this.bookingService.cancelBooking(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/begin/:bookingRequestId')
  @Roles(RolesEnum.driver)
  public async beginDriving(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    return this.bookingService.leaveToPickUp(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/pick-up/:bookingRequestId')
  @Roles(RolesEnum.driver)
  public async pickUp(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    return this.bookingService.pickUp(booking, user.id);
  }

  @Patch('vehicle/:vehicleId/complete/:bookingRequestId')
  @Roles(RolesEnum.driver)
  public async completeBooking(
    @ParamModel({ _id: 'bookingRequestId', vehicle: ':vehicleId' }, BookingSchemaName)
    booking: BookingModel,
    @User() user: UserTokenInterface,
  ): Promise<BookingModel> {
    return this.bookingService.completeBooking(booking, user.id);
  }
}
