import { IdDocumentTypeEnum } from '../../enums';
import { Schema } from 'mongoose';

export const IdentityInfoSchema: Schema = new Schema(
  {
    documentNo: { type: String, required: true },
    documentType: {
      enum: Object.values(IdDocumentTypeEnum),
      required: true,
      type: String,
    },
    expiryDate: { type: Date, required: true },
    issuedBy: { type: String },
    issuedOn: { type: Date, required: true },
  },
  {
    _id: false,
  },
);
