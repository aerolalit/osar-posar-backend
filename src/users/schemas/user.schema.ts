import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const UserSchemaName: string = 'user';

export const UserSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  email: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  lastName: { type: String, required: true },
  password: { type: String },
  resetPasswordExpires: Date,
  resetPasswordToken: String,
  salt: String,
});
