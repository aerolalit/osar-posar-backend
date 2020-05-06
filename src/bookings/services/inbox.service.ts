import { BookingSchemaName } from './../schemas/booking.schema';
import { BookingModel } from '../models';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class InboxService {
  constructor(
    @InjectModel(BookingSchemaName)
    private readonly bookingModel: Model<BookingModel>,
  ) {}

  public async getCustomerInbox(customerId: string): Promise<BookingModel[]> {
    return this.bookingModel
      .find({ customer: customerId })
      .sort({ startTime: 1 });
  }

  public async getInbox(vehicleIds: string[]): Promise<BookingModel[]> {
    return this.bookingModel
      .find({ vehicle: { $in: vehicleIds } })
      .sort({ startTime: 1 });
  }
}
