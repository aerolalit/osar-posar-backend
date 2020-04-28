import { DrivingLicenseInterface } from './../interfaces';
import {
  LICENSE_VERIFICATION_ACCEPTED,
  LICENSE_VERIFICATION_REJECTED,
} from './../constants';
import { EventDispatcher } from './../../../lib';
import { VerifyDrivingLicenseDto } from './../dtos';
import { DrivingLicenseModel } from './../models';
import { DrivingLicenseSchemaName } from './../schemas';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { VerificationActionEnum } from '../../../common';

@Injectable()
export class DrivingLicenseVerificationService {
  constructor(
    @InjectModel(DrivingLicenseSchemaName)
    private readonly drivingLicenseModel: Model<DrivingLicenseModel>,
    private readonly eventDispatcher: EventDispatcher,
  ) {}

  public async verify(
    dto: VerifyDrivingLicenseDto,
  ): Promise<DrivingLicenseInterface> {
    const drivingLicense: DrivingLicenseModel = await this.drivingLicenseModel.findById(
      dto.drivingLicenseId,
    );
    if (!drivingLicense) {
      throw new NotFoundException('Driving license does not exist');
    }

    if (dto.action === VerificationActionEnum.Accept) {
      drivingLicense.isVerified = true;
      drivingLicense.verificationRequested = null;

      await this.eventDispatcher.dispatch(
        LICENSE_VERIFICATION_ACCEPTED,
        drivingLicense,
      );
    } else {
      drivingLicense.isVerified = false;
      drivingLicense.verificationRequested = null;

      await this.eventDispatcher.dispatch(
        LICENSE_VERIFICATION_REJECTED,
        drivingLicense,
      );
    }

    drivingLicense.save();

    return drivingLicense;
  }
}
