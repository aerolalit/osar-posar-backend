import { AccessTokenPayload } from './../../auth';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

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
    userId: string,
    request: any,
  ): Promise<boolean> {
    // TODO check if the vehicle belongs to user
    const user: AccessTokenPayload = request.user;
    if (user.id === userId) {
      return true;
    }
  }
}
