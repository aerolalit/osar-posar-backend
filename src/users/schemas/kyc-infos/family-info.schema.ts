import { Schema } from 'mongoose';

export const FamilyInfoSchema: Schema = new Schema(
  {
    fatherName: { type: String },
    grandFatherName: { type: String },
    motherName: { type: String },
    spouseName: { type: String },
  },
  {
    _id: false,
  },
);
