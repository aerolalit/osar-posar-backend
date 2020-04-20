import { Injectable } from '@nestjs/common';
import { Voter, AbstractVoter } from '../../../lib';
import { DrivingLicenseModel } from './../models';
import { DrivingLicenseInterface } from './../interfaces';
import { AccessTokenPayload } from './../../auth/dtos';

@Voter()
@Injectable()
export class DrivingLicenseUpdateVoter extends AbstractVoter {
  public static readonly UPDATE: string = 'driving-license-update';

  constructor() {
    super();
  }

  protected async supports(
    attribute: string,
    drivingLicense: any,
  ): Promise<boolean> {
    return (
      attribute === DrivingLicenseUpdateVoter.UPDATE &&
      DrivingLicenseUpdateVoter.isDrivingLicense(drivingLicense)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    drivingLicense: DrivingLicenseModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (userToken.id === drivingLicense.user) {
      return true;
    }
  }

  private static isDrivingLicense(
    subject: any,
  ): subject is DrivingLicenseInterface {
    return subject.user !== undefined;
  }
}
