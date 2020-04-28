import {
  LICENSE_VERIFICATION_REQUESTED_EVENT,
  LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT,
  LICENSE_DELETED_EVENT,
} from './../constants';
import { EventDispatcher } from './../../../lib';
import { DrivingLicenseSchemaName } from './../schemas';
import { UpdateDrivingLicenseDto } from './../dtos/update-driving-license.dto';
import { CreateDrivingLicenseDto } from './../dtos';
import { Injectable, NotAcceptableException } from '@nestjs/common';
import { Model } from 'mongoose';
import { DrivingLicenseModel } from '../models';
import { DrivingLicenseInterface } from '../interfaces';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class DrivingLicenseService {
  constructor(
    @InjectModel(DrivingLicenseSchemaName)
    private readonly drivingLicenseModel: Model<DrivingLicenseModel>,
    private readonly eventDispatcher: EventDispatcher,
  ) {}

  public async create(
    userId: string,
    dto: CreateDrivingLicenseDto,
  ): Promise<DrivingLicenseModel> {
    if (await this.drivingLicenseModel.findOne({ user: userId })) {
      throw new NotAcceptableException(
        'only one driving license registration allowed for now!',
      );
    }

    return this.drivingLicenseModel.create({
      ...dto,
      user: userId,
    });
  }

  public async findAllOfUser(
    userId: string,
  ): Promise<DrivingLicenseInterface[]> {
    return this.drivingLicenseModel.find({ user: userId });
  }

  public async findOneById(id: string): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseModel.findById(id);
  }

  public async update(
    drivingLicenseId: string,
    dto: UpdateDrivingLicenseDto,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseModel.findByIdAndUpdate(
      drivingLicenseId,
      { $set: dto },
      { new: true },
    );
  }

  public async delete(
    drivingLicense: DrivingLicenseModel,
  ): Promise<DrivingLicenseInterface> {
    await this.eventDispatcher.dispatch(LICENSE_DELETED_EVENT, drivingLicense);

    return this.drivingLicenseModel.findByIdAndDelete(drivingLicense.id);
  }

  public async requestVerification(
    drivingLicense: DrivingLicenseModel,
  ): Promise<DrivingLicenseInterface> {
    drivingLicense.verificationRequested = true;
    drivingLicense.save();

    await this.eventDispatcher.dispatch(
      LICENSE_VERIFICATION_REQUESTED_EVENT,
      drivingLicense,
    );

    return drivingLicense;
  }

  public async cancelVerificationRequest(
    drivingLicense: DrivingLicenseModel,
  ): Promise<DrivingLicenseInterface> {
    drivingLicense.verificationRequested = false;
    drivingLicense.save();

    await this.eventDispatcher.dispatch(
      LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT,
      drivingLicense,
    );

    return drivingLicense;
  }
}
