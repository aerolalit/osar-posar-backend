import { UserSchemaName } from './../../users/schemas';
import { TempTokenTypeEnum } from './../enums';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const TempTokenSchemaName: string = 'temp-token';

export const TempTokenSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  expiryDate: { type: Date },
  salt: { type: String },
  token: { type: String, required: true },
  type: { type: String, enum: Object.values(TempTokenTypeEnum) },
  user: { type: String, required: true, ref: UserSchemaName },
});
