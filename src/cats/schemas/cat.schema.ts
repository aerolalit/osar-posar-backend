import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const CatSchemaName: string = 'cat';

export const CatSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  name: { type: String, required: true, unique: true },
  nickName: { String },
  passportNo: { type: Number },
}).index({ name: 1 }, { unique: true });
