import { BookingStatusEnum } from '../enums';
import { GeoPointSchema } from '../../../common';
import { UserSchemaName } from '../../users/schemas';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { VehicleSchemaName } from '../../vehicles';

export const BookingSchemaName: string = 'booking';

export const BookingSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    customer: { type: String, required: true, ref: UserSchemaName },
    endPoint: { type: GeoPointSchema, required: true },
    endPointAddress: { type: String, required: true },
    endTime: { type: Date },
    fare: { type: Number, required: true }, // in cents
    journeyTime: { type: Number, required: true },
    loadTime: { type: Number, required: true },
    startPoint: { type: GeoPointSchema, required: true },
    startPointAddress: { type: String, required: true },
    startTime: { type: Date, required: true },
    status: {
      default: BookingStatusEnum.Pending,
      enum: Object.values(BookingStatusEnum),
      type: String,
    },
    unloadTime: { type: Number, required: true },
    vehicle: { type: String, required: true, ref: VehicleSchemaName },
  },
  {
    timestamps: true,
  },
);
