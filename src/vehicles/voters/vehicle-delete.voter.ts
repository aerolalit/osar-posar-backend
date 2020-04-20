import { Injectable } from '@nestjs/common';
import { VehicleModel } from './../models';
import { AccessTokenPayload } from './../../auth';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class VehicleDeleteVoter extends AbstractVoter {
  public static readonly DELETE: string = 'vehicle-delete';

  protected async supports(attribute: string, userId: any): Promise<boolean> {
    return (
      attribute === VehicleDeleteVoter.DELETE && typeof userId === 'string'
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
}
