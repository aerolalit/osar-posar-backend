import { Schema } from 'mongoose';
import { GenderEnum } from '../../enums';

export const PersonalInfoSchema: Schema = new Schema(
  {
    gender: { type: String, required: true, enum: Object.values(GenderEnum) },
  },
  {
    _id: false,
  },
);
