import { RatingReceiverRoleEnum, RatingStarsValueEnum } from './../enums';
import { VehicleSchemaName } from '../../vehicles/schemas';
import { BookingSchemaName } from '../../bookings/schemas';
import { UserSchemaName } from '../../users/schemas';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { RatingStarsSchema } from './rating-stars.schema';

export const RatingSchemaName: string = 'rating';

export const RatingSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    booking: { type: String, ref: BookingSchemaName, required: true },
    overallStar: { type: String, enum: Object.values(RatingStarsValueEnum), required: true },
    receiver: { type: String, ref: UserSchemaName, required: true },
    receiverRole: { type: String, enum: Object.values(RatingReceiverRoleEnum) },
    review: { type: String, required: true },
    reviewer: { type: String, ref: UserSchemaName, required: true },
    stars: { type: RatingStarsSchema },
    vehicle: { type: String, ref: VehicleSchemaName },
    visible: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
)
  .index({ user: 1 })
  .index({ vehicle: 1 })
  .index({ reviewer: true });
