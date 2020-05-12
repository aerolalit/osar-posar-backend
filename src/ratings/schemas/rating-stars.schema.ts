import { RatingStarsValueEnum } from './../enums';
import { Schema } from 'mongoose';

export const RatingStarsSchema: Schema = new Schema(
  {
    accuracy: { type: Number, enum: Object.values(RatingStarsValueEnum) },
    communication: { type: Number, enum: Object.values(RatingStarsValueEnum) },
    timeliness: { type: Number, enum: Object.values(RatingStarsValueEnum) },
    value: { type: Number, enum: Object.values(RatingStarsValueEnum) },
  },
  {
    _id: false,
  },
);
