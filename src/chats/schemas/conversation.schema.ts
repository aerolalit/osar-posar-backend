import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { VehicleSchemaName } from '../../../src/vehicles';
import { UserSchemaName } from '../../../src/users';
import { BookingStatusEnum } from '../../../src/bookings/enums';

export const ConversationSchemaName: string = 'conversation';

export const ConversationSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    vehicle: { type: String, ref: VehicleSchemaName, required: true },
    owner: { type: String, ref: UserSchemaName, required: true },
    customer: { type: String, ref: UserSchemaName, required: true },
    recentMessage: { type: String, required: true },
    bookingStatus: { type: String, enum: Object.values(BookingStatusEnum) },
  },
  {
    timestamps: true,
  },
)
  .index({ vehicle: 1 })
  .index({ customer: 1 })
  .index({ vehicle: 1, customer: 1, owner: 1 }, { unique: true });
