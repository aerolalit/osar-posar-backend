import { UserRoleSchema } from './user-role.schema';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const UserSchemaName: string = 'user';

export const UserSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    dob: { type: Date, required: true },
    email: { type: String, index: true, unique: true, sparse: true },
    firstName: { type: String, required: true },
    isEmailVerified: { type: Boolean, default: false },
    isMobileVerified: { type: Boolean, default: false },
    lastName: { type: String, required: true },
    mobileNumber: { type: String, required: true, unique: true },
    password: { type: String },
    roles: [UserRoleSchema],
    salt: { type: String },
    expoTokens: [{ type: String, required: false }],
  },
  {
    timestamps: true,
  },
);

UserSchema.methods.toJSON = function(): any {
  const obj: any = this.toObject();
  if (obj.password) {
    delete obj.password;
    delete obj.salt;
    delete obj.expoTokens;
  }

  return obj;
};

UserSchema.methods.fullName = function(): any {
  return this.firstName + ' ' + this.lastName;
};
