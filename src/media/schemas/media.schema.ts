import { AWSContainerNameEnum } from './../enums';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const MediaSchemaName: string = 'media';

export const MediaSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  container: {
    enum: Object.values(AWSContainerNameEnum),
    required: true,
    type: String,
  },
  containerId: {
    required: true,
    type: String,
  },
  keys: [{ type: String }],
})
  .index({ container: 1 })
  .index({ containerId: 1 });
