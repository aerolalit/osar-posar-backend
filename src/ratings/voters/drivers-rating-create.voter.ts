import { BookingModel } from './../../bookings/models';
import { BookingInterface } from './../../bookings/interfaces';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class DriversRatingCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'driver-rating-create';

  protected async supports(attribute: string, booking: any): Promise<boolean> {
    return (
      attribute === DriversRatingCreateVoter.CREATE && DriversRatingCreateVoter.isBooking(booking)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    booking: BookingModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (booking.customer === userToken.id) {
      return true;
    }
  }

  private static isBooking(subject: any): subject is BookingInterface {
    return subject.customer !== undefined;
  }
}
