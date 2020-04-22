import { CalendarService } from './../services';
import { Injectable } from '@nestjs/common';
import { VehicleModel } from './../../vehicles/models';
import { VEHICLE_REGISTRATION_EVENT } from './../../vehicles/constants';
import { EventListener } from '../../../lib';

@Injectable()
export class VehicleRegistrationListner {
  constructor(private readonly calendarService: CalendarService) {}

  @EventListener(VEHICLE_REGISTRATION_EVENT)
  public async onVehicleRegistration(vehicle: VehicleModel): Promise<void> {
    await this.calendarService.createVehicleCalendar(vehicle);
  }
}
