import {
  LICENSE_VERIFICATION_REQUESTED_EVENT,
  LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT,
  LICENSE_DELETED_EVENT,
  LICENSE_VERIFICATION_ACCEPTED,
  LICENSE_VERIFICATION_REJECTED,
} from './../../driving-licenses/constants';
import { DrivingLicenseModel } from './../../driving-licenses/models';
import { DrivingLicenseVerificationTicketService } from './../services';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class LicenseVerificationEventListener {
  constructor(
    private readonly ticketService: DrivingLicenseVerificationTicketService,
  ) {}

  @EventListener(LICENSE_VERIFICATION_REQUESTED_EVENT)
  public async onLicenseVerificationRequested(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.createTicket(drivingLicense);
  }

  @EventListener(LICENSE_VERIFICATION_REQUEST_CANCELLED_EVENT)
  public async onLicenseVerificationRequestCannelled(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.deleteTicket(drivingLicense);
  }

  @EventListener(LICENSE_DELETED_EVENT)
  public async onLicenseDeletedEvent(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.deleteTicket(drivingLicense);
  }

  @EventListener(LICENSE_VERIFICATION_ACCEPTED)
  public async onLicenseAcceptedEvent(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.deleteTicket(drivingLicense);
  }

  @EventListener(LICENSE_VERIFICATION_REJECTED)
  public async onLicenseRejectedEvent(
    drivingLicense: DrivingLicenseModel,
  ): Promise<void> {
    await this.ticketService.deleteTicket(drivingLicense);
  }
}
