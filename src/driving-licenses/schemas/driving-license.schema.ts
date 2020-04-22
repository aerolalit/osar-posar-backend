import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { UserSchemaName } from './../../users/schemas';
import { DrivingLicenseCategoryEnum } from '../enums';

export const DrivingLicenseSchemaName: string = 'driving-licence';

export const DrivingLicenseSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  categories: [
    {
      enum: Object.values(DrivingLicenseCategoryEnum),
      required: true,
      type: String,
    },
  ],
  expiryDate: { type: Date, required: true },
  isVerified: { type: Boolean, default: false },
  issuedBy: { type: String },
  issuedOn: { type: Date, required: true },
  licenseNo: { type: String, required: true },
  user: { type: String, required: true, ref: UserSchemaName },
  verificationRequested: { type: Boolean, default: false },
});
