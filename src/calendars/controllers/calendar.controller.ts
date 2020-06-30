import { CalendarInterface } from '../interfaces';
import { CalendarService } from '../services';
import { AbstractController, Roles, RolesEnum, JwtAuthGuard, ParamModel } from '../../../lib';
import {
  Controller,
  Get,
  Param,
  UseGuards,
  Post,
  Inject,
  forwardRef,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CalendarSchemaName } from '../schemas';
import { CalendarModel } from '../models';
import { BookingModel, BookingService } from '../../../src/bookings';
import { ConversationModel } from '../../chats/models';
import { ConversationService } from '../../chats/services';

@Controller('calendar')
@ApiTags('calendar')
@UseGuards(JwtAuthGuard)
export class CalendarController extends AbstractController {
  constructor(
    private readonly calendarService: CalendarService,
    @Inject(forwardRef(() => BookingService)) private readonly bookingService: BookingService,
    private readonly conversationService: ConversationService,
  ) {
    super();
  }

  @Get('vehicle/:vehicleId')
  @Roles(RolesEnum.driver, RolesEnum.owner) // TODO test endpoint
  public async getVehicleCalendar(
    @Param('vehicleId') vehicleId: string,
  ): Promise<CalendarInterface[]> {
    return this.calendarService.getVehiclesCalendarEntries(vehicleId);
  }

  @Get(':calendarId/vehicle/:vehicleId/find-conversation')
  @Roles(RolesEnum.driver, RolesEnum.owner)
  public async findConversation(
    @ParamModel({ _id: 'calendarId', vehicle: ':vehicleId' }, CalendarSchemaName)
    calendar: CalendarModel,
    @Param('vehicleId') vehicleId: string,
  ): Promise<ConversationModel> {
    const booking: BookingModel = await this.bookingService.findBooking(vehicleId, calendar);
    if (!booking) {
      throw new NotFoundException();
    }

    return this.conversationService.queryOne({
      vehicle: vehicleId,
      customer: booking.customer,
    });
  }
}
