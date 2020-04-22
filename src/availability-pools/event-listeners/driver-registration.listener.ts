import { UserModel } from './../../users/models/user.model';
import { CalendarService } from './../services';
import { DRIVER_REGISTRATION_EVENT } from './../../users/constants';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class DriverRegistrationListner {
  constructor(private readonly calendarService: CalendarService) {}

  @EventListener(DRIVER_REGISTRATION_EVENT)
  public async onVehicleRegistration(driver: UserModel): Promise<void> {
    await this.calendarService.createDriversCalendar(driver.id);
  }
}
