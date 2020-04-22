import {
  LICENSE_VERIFICATION_REQUESTED_EVENT,
  LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT,
} from './../../driving-licenses/constants';
import { DrivingLicenseModel } from './../../driving-licenses/models';
import { TicketService } from './../services';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class LicenseVerificationEventListener {
  constructor(private readonly ticketService: TicketService) {}

  @EventListener(LICENSE_VERIFICATION_REQUESTED_EVENT)
  public async onLicenseVerificationRequested(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.createLicenseVerificationRequestTicket(
      drivingLicense,
    );
  }

  @EventListener(LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT)
  public async onLicenseVerificationRequestCannelled(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.deleteLicenseVerificationRequestTicket(
      drivingLicense,
    );
  }
}
