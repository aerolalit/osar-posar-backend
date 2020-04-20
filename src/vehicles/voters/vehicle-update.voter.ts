import { Injectable } from '@nestjs/common';
import { VehicleModel } from './../models';
import { UserInterface } from './../../users/interfaces';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class VehicleUpdateVoter extends AbstractVoter {
  public static readonly UPDATE: string = 'vehicle-update';

  protected async supports(attribute: string, vehicle: any): Promise<boolean> {
    return (
      attribute === VehicleUpdateVoter.UPDATE &&
      VehicleUpdateVoter.isVehicle(vehicle)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    vehicle: VehicleModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (userToken.id === vehicle.owner) {
      return true;
    }
  }

  private static isVehicle(subject: any): subject is UserInterface {
    return subject.owner !== undefined;
  }
}
