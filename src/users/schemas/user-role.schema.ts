import { Schema } from 'mongoose';
import { RolesEnum } from './../../../lib/auth';
import { PermissionSchema } from './permission.schema';

export const UserRoleSchema: Schema = new Schema(
  {
    permissions: [PermissionSchema],
    type: {
      enum: Object.values(RolesEnum),
      required: true,
      type: String,
    },
  },
  {
    _id: false,
  },
);
