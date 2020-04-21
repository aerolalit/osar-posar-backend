import { GeoCoordinateTypeEnum } from './../enums/geo-coordinate-type.enum';
import { Schema } from 'mongoose';

export const GeoSchema: Schema = new Schema({
  coordinats: [],
  type: {
    enum: Object.values(GeoCoordinateTypeEnum),
    required: true,
    type: String,
  },
});
