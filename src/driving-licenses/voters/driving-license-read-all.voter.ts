import { Injectable } from '@nestjs/common';
import { UserModel } from './../../users/models';
import { UserInterface } from './../../users/interfaces';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';

@Voter()
@Injectable()
export class DrivingLicenseReadAllVoter extends AbstractVoter {
  public static readonly READALL: string = 'driving-license-read-all';

  constructor() {
    super();
  }

  protected async supports(attribute: string, user: any): Promise<boolean> {
    return (
      attribute === DrivingLicenseReadAllVoter.READALL &&
      DrivingLicenseReadAllVoter.isUser(user)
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
