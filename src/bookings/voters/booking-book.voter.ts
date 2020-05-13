import { BookingInterface } from './../interfaces';
import { BookingModel } from './../models/booking.model';
import { Voter, AbstractVoter, AccessTokenPayload } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class BookingBookVoter extends AbstractVoter {
  public static readonly BOOK: string = 'booking-book';

  protected async supports(attribute: string, booking: any): Promise<boolean> {
    return attribute === BookingBookVoter.BOOK && BookingBookVoter.isBooking(booking);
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
