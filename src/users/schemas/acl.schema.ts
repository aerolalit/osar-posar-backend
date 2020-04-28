import { Schema } from 'mongoose';

export const AclSchema: Schema = new Schema(
  {
    create: { type: Boolean },
    delete: { type: Boolean },
    read: { type: Boolean },
    service: { type: String, required: true },
    update: { type: Boolean },
  },
  { _id: false },
);
