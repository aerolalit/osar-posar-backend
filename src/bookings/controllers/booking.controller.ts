import { PermissionInterface } from './../../auth';
import { UserRoleInterface } from './../../users';
import { BookingSchemaName } from './../schemas';
import { BookingModel } from './../models';
import { JwtAuthGuard } from '../../auth/guards';
import { RolesEnum, ParamModel, Roles } from '../../../lib';
import { VehicleModel } from '../../vehicles/models';
import { CalendarService } from '../../calendars/services';
import { UserTokenInterface } from '../../auth/interfaces';
import { BookingRequestDto } from '../dtos';
import { BookingService } from '../services';
import { ApiTags } from '@nestjs/swagger';
import {
  Controller,
  Post,
  Body,
  NotAcceptableException,
  UseGuards,
  Get,
} from '@nestjs/common';
import { User } from '../../auth/decorator';
import { VehicleSchemaName } from '../../vehicles';

@ApiTags('Booking Requests')
@Controller()
@UseGuards(JwtAuthGuard)
export class BookingController {
  constructor(
    private readonly bookingService: BookingService,
    private readonly calendarService: CalendarService,
  ) {}

  @Get('bookings')
  @Roles(RolesEnum.user, RolesEnum.sahuji)
  public async getAllRequests(
    @User() userToken: UserTokenInterface,
  ): Promise<BookingModel[]> {
    const vehicleIds: Set<string> = new Set<string>();

    userToken.roles.forEach((role: UserRoleInterface): void => {
      role.permissions.forEach((permission: PermissionInterface): void => {
        vehicleIds.add(permission.vehicleId);
      });
    });

    return this.bookingService.getBookings(Array.from(vehicleIds));
  }

  @Post('vehicle/:vehicleId/request-booking')
  @Roles(RolesEnum.user)
  public async requestBooking(
    @ParamModel(':vehicleId', VehicleSchemaName) vehicle: VehicleModel,
    @Body() dto: BookingRequestDto,
    @User() userToken: UserTokenInterface,
  ): Promise<any> {
    if (
      await this.calendarService.isVehicleAvailable(
        vehicle.id,
        dto.startTime,
        dto.endTime,
      )
    ) {
      return this.bookingService.createRequest(dto, vehicle.id, userToken.id);
    } else {
      throw new NotAcceptableException(
        'Vehicle not available in the given time slot',
      );
    }
  }

  @Roles(RolesEnum.driver, RolesEnum.sahuji)
  @Post('vehicle/:vehicleId/decline-request/:bookingRequestId')
  public async declineRequest(
    @ParamModel(
      { _id: 'bookingRequestId', vehicle: ':vehicleId' },
      BookingSchemaName,
    )
    booking: BookingModel,
  ): Promise<BookingModel> {
    return this.bookingService.declineRequest(booking);
  }

  @Post('vehicle/:vehicleId/accept-request/:bookingRequestId')
  @Roles(RolesEnum.driver, RolesEnum.sahuji)
  public async acceptRequest(
    @ParamModel(
      { _id: 'bookingRequestId', vehicle: ':vehicleId' },
      BookingSchemaName,
    )
    booking: BookingModel,
  ): Promise<BookingModel> {
    return this.bookingService.acceptRequest(booking);
  }
}
