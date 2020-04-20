import { Schema } from 'mongoose';

export const VehicleMaxWeightSchema: Schema = new Schema(
  {
    unit: { type: String, required: true },
    value: { type: Number, required: true },
  },
  {
    _id: false,
  },
);
