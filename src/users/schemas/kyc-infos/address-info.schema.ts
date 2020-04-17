import { Schema } from 'mongoose';

export const AddressInfoSchema: Schema = new Schema(
  {
    country: { type: String, default: 'Nepal', required: true },
    district: { type: String, required: true },
    vdc: { type: String, required: true },
    ward: { type: Number },
  },
  {
    _id: false,
  },
);
