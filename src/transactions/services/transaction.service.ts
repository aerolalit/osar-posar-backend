import { TransactionStatusEnum, TransactionPartyEnum, PaymentMethodEnum } from './../enums';
import { SERVICE_CHARGE_RATE } from './../constants';
import { BookingModel } from './../../bookings/models';
import { TransactionSchemaName } from '../schemas';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TransactionModel } from '../models';

@Injectable()
export class TransactionService {
  constructor(
    @InjectModel(TransactionSchemaName) private readonly transactionModel: Model<TransactionModel>,
  ) {}

  public async getCustomerTransactions(customerId: string): Promise<TransactionModel[]> {
    return this.transactionModel.find({ user: customerId, party: TransactionPartyEnum.Customer });
  }

  public async getOwnerTransactions(ownerId: string): Promise<TransactionModel[]> {
    return this.transactionModel.find({ user: ownerId, party: TransactionPartyEnum.Owner });
  }

  public async createTransactionsOnVehicleBook(
    booking: BookingModel,
    ownerId: string,
  ): Promise<void> {
    await this.bookOwnerTransaction(booking, ownerId);
    await this.bookCustomerTransaction(booking, booking.customer);
  }

  public async executeTransactionOnBookingCompletion(booking: BookingModel): Promise<void> {
    const transactions: TransactionModel[] = await this.transactionModel.find({
      booking: booking._id,
    });

    transactions.forEach(
      async (_transaction: TransactionModel): Promise<void> => {
        await this.transactionModel.findByIdAndUpdate(_transaction._id, {
          status: TransactionStatusEnum.Executed,
        });
      },
    );
  }

  private async bookOwnerTransaction(booking: BookingModel, ownerId: string): Promise<void> {
    await this.transactionModel.create({
      booking: booking._id,
      fare: booking.fare,
      party: TransactionPartyEnum.Owner,
      paymentMethod: PaymentMethodEnum.Cash,
      serviceCharge: booking.fare * SERVICE_CHARGE_RATE,
      status: TransactionStatusEnum.Booked,
      user: ownerId,
    });
  }

  private async bookCustomerTransaction(booking: BookingModel, customerId: string): Promise<void> {
    await this.transactionModel.create({
      booking: booking._id,
      fare: booking.fare,
      party: TransactionPartyEnum.Customer,
      paymentMethod: PaymentMethodEnum.Cash,
      serviceCharge: 0,
      status: TransactionStatusEnum.Booked,
      user: customerId,
    });
  }
}
