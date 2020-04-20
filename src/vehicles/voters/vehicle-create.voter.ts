import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class VehicleCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'vehicle-create';

  protected async supports(attribute: string, userId: any): Promise<boolean> {
    return (
      attribute === VehicleCreateVoter.CREATE && typeof userId === 'string'
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    userId: string,
    request: any,
  ): Promise<boolean> {
    const user: AccessTokenPayload = request.user;
    if (user.id === userId) {
      return true;
    }
  }
}
