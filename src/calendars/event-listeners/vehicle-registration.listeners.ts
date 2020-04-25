import { VEHICLE_DELETED_EVENT } from './../../vehicles/constants';
import { CalendarService } from '../services';
import { Injectable } from '@nestjs/common';
import { VehicleModel } from '../../vehicles/models';
import {
  VEHICLE_REGISTRATION_EVENT,
  VEHICLE_DRIVER_UPDATED,
} from '../../vehicles/constants';
import { EventListener } from '../../../lib';

@Injectable()
export class VehicleEventsListener {
  constructor(private readonly calendarService: CalendarService) {}

  @EventListener(VEHICLE_REGISTRATION_EVENT)
  public async onVehicleRegistration(vehicle: VehicleModel): Promise<void> {
    await this.calendarService.createVehicleCalendar(vehicle);
  }

  @EventListener(VEHICLE_DRIVER_UPDATED)
  public async onDriverUpdate(vehicle: VehicleModel): Promise<void> {
    await this.calendarService.updateDriverToVehicle(vehicle);
  }

  @EventListener(VEHICLE_DELETED_EVENT)
  public async onVehicleDeleten(vehicle: VehicleModel): Promise<void> {
    await this.calendarService.deleteVehicleCalendar(vehicle);
  }
}
