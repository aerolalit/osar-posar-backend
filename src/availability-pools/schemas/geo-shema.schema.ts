import { Schema } from 'mongoose';

export const GeoSchema: Schema = new Schema({
  coordinats: [],
  type: { type: String, enum: ['LineString', 'Point'] },
});
