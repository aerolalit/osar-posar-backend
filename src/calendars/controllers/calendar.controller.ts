import { CalendarInterface } from '../interfaces';
import { CalendarService } from '../services';
import { AbstractController, Roles, RolesEnum, JwtAuthGuard } from '../../../lib';
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@Controller('calendar')
@ApiTags('calendar')
@UseGuards(JwtAuthGuard)
export class CalendarController extends AbstractController {
  constructor(private readonly calendarService: CalendarService) {
    super();
  }

  @Get('vehicle/:vehicleId')
  @Roles(RolesEnum.driver, RolesEnum.owner) // TODO test endpoint
  public async getVehicleCalendar(
    @Param('vehicleId') vehicleId: string,
  ): Promise<CalendarInterface[]> {
    return this.calendarService.getVehiclesCalendarEntries(vehicleId);
  }
}
