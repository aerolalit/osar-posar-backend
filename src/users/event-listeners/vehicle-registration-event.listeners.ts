import { VehicleModel } from '../../vehicles/models';
import { VEHICLE_REGISTRATION_EVENT } from '../../vehicles/constants';
import { UserService } from '../services';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class VehicleRegistrationEventListener {
  constructor(private readonly userService: UserService) {}

  @EventListener(VEHICLE_REGISTRATION_EVENT)
  public async onUserRegistration(
    vehicle: VehicleModel,
    userId: string,
  ): Promise<void> {
    await this.userService.assignSahujiRoleToUser(vehicle, userId);
  }
}
