import { AccessTokenPayload } from './../../auth/dtos/access-token-payload.dto';
import { Injectable } from '@nestjs/common';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class DrivingLicenseCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'driving-license-create';

  constructor() {
    super();
  }

  protected async supports(attribute: string, userId: any): Promise<boolean> {
    return (
      attribute === DrivingLicenseCreateVoter.CREATE &&
      typeof userId === 'string'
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
