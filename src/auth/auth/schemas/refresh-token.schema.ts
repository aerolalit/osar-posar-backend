import { UserSchemaName } from './../../users/schemas';
import { Schema, Query } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const RefreshTokenSchemaName: string = 'RefreshToken';

export const RefreshTokenSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  ip: { type: String },
  revoked: { type: Boolean, default: false },
  user: { type: String, required: true, ref: UserSchemaName },
  userAgent: { type: String },
});

RefreshTokenSchema.methods.isValid = function(userAgent?: string): boolean {
  return this.userAgent === userAgent && !this.revoked;
};

RefreshTokenSchema.methods.invalidateRelated = async function(): Promise<
  Query<any>
> {
  return this.model(RefreshTokenSchemaName).updateMany(
    { user: this.user },
    { revoked: true },
  );
};

RefreshTokenSchema.methods.invalidateToken = async function(): Promise<
  Query<any>
> {
  this.revoked = true;

  return this.save();
};
