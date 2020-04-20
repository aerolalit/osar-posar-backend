import { UserModel } from './../../users/models';
import { UserInterface } from './../../users/interfaces';
import { AccessTokenPayload } from './../../auth/dtos';
import { Injectable } from '@nestjs/common';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class DrivingLicenseCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'driving-license-create';

  constructor() {
    super();
  }

  protected async supports(attribute: string, user: any): Promise<boolean> {
    return (
      attribute === DrivingLicenseCreateVoter.CREATE &&
      DrivingLicenseCreateVoter.isUser(user)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    user: UserModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (user.id === userToken.id) {
      return true;
    }
  }

  private static isUser(subject: any): subject is UserInterface {
    return subject.mobileNumber !== undefined;
  }
}
