import { VehicleModel } from '../../vehicles/models';
import {
  VEHICLE_REGISTRATION_EVENT,
  VEHICLE_DELETED_EVENT,
  VEHICLE_DRIVER_UPDATED,
} from '../../vehicles/constants';
import { UserService } from '../services';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class VehicleEventListener {
  constructor(private readonly userService: UserService) {}

  @EventListener(VEHICLE_REGISTRATION_EVENT)
  public async onVehicleRegistration(
    vehicle: VehicleModel,
    userId: string,
  ): Promise<void> {
    await this.userService.assignSahujiRoleToUser(vehicle, userId);
  }

  @EventListener(VEHICLE_DELETED_EVENT)
  public async onVehicleDeletion(vehicle: VehicleModel): Promise<void> {
    await this.userService.removePermissionsForVehicle(vehicle.id);
  }

  @EventListener(VEHICLE_DRIVER_UPDATED)
  public async onVehicleDriverUpdatedEvent(
    vehicle: VehicleModel,
  ): Promise<void> {
    await this.userService.removeDriverPermissionVehicle(vehicle.id);
    const driverId: string =
      typeof vehicle.driver === 'string' ? vehicle.driver : vehicle.driver.id;
    await this.userService.assignDriverPermission(vehicle.id, driverId);
  }
}
