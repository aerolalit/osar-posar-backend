import { JwtAuthGuard } from './../../auth/guards';
import { AvailabilityPoolInterface } from './../interfaces';
import { CalendarService } from './../services';
import { AbstractController, Roles, RolesEnum } from './../../../lib';
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@Controller('calendar')
@ApiTags('calendar')
@UseGuards(JwtAuthGuard)
export class CalendarController extends AbstractController {
  constructor(private readonly calendarService: CalendarService) {
    super();
  }

  @Get('vehicle/:id')
  @Roles(RolesEnum.driver, RolesEnum.sahuji) // TODO test endpoint
  public async getVehicleCalendar(
    @Param('id') vehicleId: string,
  ): Promise<AvailabilityPoolInterface[]> {
    return this.calendarService.getVehiclesCalendarEntries(vehicleId);
  }

  @Get('driver/:id')
  @Roles(RolesEnum.user)
  public async getDriverCalendar(
    @Param('id') driverId: string,
  ): Promise<AvailabilityPoolInterface[]> {
    return this.calendarService.getDriversCalendarEntries(driverId);
  }

  @Get('customer/:id')
  @Roles(RolesEnum.user)
  public async getCustomerCalendar(
    @Param('id') customerId: string,
  ): Promise<AvailabilityPoolInterface[]> {
    return this.calendarService.getCustomersCalendarEntries(customerId);
  }
}
