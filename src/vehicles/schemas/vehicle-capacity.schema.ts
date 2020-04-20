import { LengthUnitEnum } from '../../../common';
import { Schema } from 'mongoose';

export const VehicleCapacitySchema: Schema = new Schema(
  {
    height: { type: Number, required: true },
    length: { type: Number, required: true },
    unit: { type: String, enum: Object.values(LengthUnitEnum), required: true },
    width: { type: Number, required: true },
  },
  { _id: false },
);
