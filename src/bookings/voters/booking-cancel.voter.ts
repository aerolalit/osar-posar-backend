import { BookingInterface } from './../interfaces/booking.interface';
import { BookingModel } from './../models/booking.model';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class BookingCancelVoter extends AbstractVoter {
  public static readonly CANCEL: string = 'booking-cancel';

  protected async supports(attribute: string, booking: any): Promise<boolean> {
    return attribute === BookingCancelVoter.CANCEL && BookingCancelVoter.isBooking(booking);
  }

  protected async voteOnAttribute(
    attribute: string,
    booking: BookingModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;

    if (
      booking.customer === userToken.id ||
      userToken.getAllVehicleIds().includes(booking.vehicle)
    ) {
      return true;
    }
  }

  private static isBooking(subject: any): subject is BookingInterface {
    return subject.customer !== undefined;
  }
}
