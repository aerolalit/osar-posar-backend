import { GeoCoordinateTypeEnum } from '../enums';
import { Schema } from 'mongoose';

export const GeoSchema: Schema = new Schema(
  {
    coordinates: [],
    type: {
      enum: Object.values(GeoCoordinateTypeEnum),
      required: true,
      type: String,
    },
  },
  {
    _id: false,
  },
);
