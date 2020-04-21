import { Schema } from 'mongoose';

export const GeoPointSchema: Schema = new Schema(
  {
    coordinates: [],
    type: {
      enum: ['Point'],
      required: true,
      type: String,
    },
  },
  {
    _id: false,
  },
);
