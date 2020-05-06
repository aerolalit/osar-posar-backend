import { JwtAuthGuard } from '../../auth/guards';
import { CalendarInterface } from '../interfaces';
import { CalendarService } from '../services';
import { AbstractController, Roles, RolesEnum } from '../../../lib';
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
  @Roles(RolesEnum.driver, RolesEnum.owner) // TODO test endpoint
  public async getVehicleCalendar(
    @Param('id') vehicleId: string,
  ): Promise<CalendarInterface[]> {
    return this.calendarService.getVehiclesCalendarEntries(vehicleId);
  }
}
