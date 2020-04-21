import { Injectable } from '@nestjs/common';
import { VehicleModel } from './../../vehicles/models';
import { VEHICLE_REGISTRATION_EVENT } from './../../vehicles/constants';
import { AvailabilityPoolService } from '../services';
import { EventListener } from '../../../lib';

@Injectable()
export class VehicleRegistrationListner {
  constructor(
    private readonly availabilityPoolService: AvailabilityPoolService,
  ) {}

  @EventListener(VEHICLE_REGISTRATION_EVENT)
  public async onVehicleRegistration(
    vehicle: VehicleModel,
    driver: string,
  ): Promise<void> {
    console.log(vehicle);
    await this.availabilityPoolService.createAvailability(
      vehicle,
      driver,
      new Date(),
    );
  }
}
