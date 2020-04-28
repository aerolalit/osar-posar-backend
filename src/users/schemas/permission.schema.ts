import { Schema } from 'mongoose';
import { AclSchema } from './acl.schema';

export const PermissionSchema: Schema = new Schema(
  {
    acls: [AclSchema],
    vehicleId: { type: String, required: true },
  },
  {
    _id: false,
  },
);

PermissionSchema.methods.hasAcls = function(): boolean {
  return this.acls.length > 0;
};
