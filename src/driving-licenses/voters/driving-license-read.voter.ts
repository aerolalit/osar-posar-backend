import { UserInterface } from './../../users/interfaces';
import { UserModel } from './../../users/models';
import { AccessTokenPayload } from './../../auth/dtos/access-token-payload.dto';
import { Injectable } from '@nestjs/common';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class DrivingLicenseReadVoter extends AbstractVoter {
  public static readonly READ: string = 'driving-license-read';

  constructor() {
    super();
  }

  protected async supports(attribute: string, user: any): Promise<boolean> {
    return (
      attribute === DrivingLicenseReadVoter.READ &&
      DrivingLicenseReadVoter.isUser(user)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    user: UserModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (userToken.id === user.id) {
      return true;
    }
  }

  private static isUser(subject: any): subject is UserInterface {
    return subject.mobileNumber !== undefined;
  }
}
