import { Schema } from 'mongoose';

export const VehilePricingSchema: Schema = new Schema(
  {
    distance: [{ type: Schema.Types.Mixed, required: true }],
  },
  {
    _id: false,
  },
);
