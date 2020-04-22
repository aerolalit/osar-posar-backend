import { DrivingLicenseModel } from './../../driving-licenses/models';
import { TicketTypeEnum } from './../enums';
import { TicketSchemaName } from './../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TicketModel } from '../models';
import { Model } from 'mongoose';

@Injectable()
export class TicketService {
  constructor(
    @InjectModel(TicketSchemaName)
    private readonly ticketModel: Model<TicketModel>,
  ) {}

  public async createLicenseVerificationRequestTicket(
    drivingLicense: DrivingLicenseModel,
  ): Promise<TicketModel> {
    const ticket: TicketModel = await this.ticketModel.findOne({
      refDocId: drivingLicense.id,
      type: TicketTypeEnum.LicenseVerification,
    });

    if (ticket) {
      return;
    }

    return this.ticketModel.create({
      refDocId: drivingLicense.id,
      type: TicketTypeEnum.LicenseVerification,
    });
  }

  public async deleteLicenseVerificationRequestTicket(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketModel.deleteOne({
      refDocId: drivingLicense.id,
      type: TicketTypeEnum.LicenseVerification,
    });
  }
}
