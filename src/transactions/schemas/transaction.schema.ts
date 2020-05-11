import { TransactionPartyEnum } from './../enums';
import { BookingSchemaName } from './../../bookings/schemas';
import { UserSchemaName } from './../../users';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const TransactionSchemaName: string = 'transaction';

export const TransactionSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  booking: { type: String, ref: BookingSchemaName },
  fare: { type: Number, required: true },
  party: { type: String, required: true, enum: Object.values(TransactionPartyEnum) },
  paymentMethod: { type: String },
  serviceCharge: { type: Number },
  status: { type: String },
  user: { type: String, ref: UserSchemaName },
});
