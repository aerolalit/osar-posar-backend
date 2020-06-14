import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { UserSchemaName } from '../../users/schemas';
import { ConversationSchemaName } from './conversation.schema';

export const MessageSchemaName: string = 'message';

export const MessageSchema: Schema = new Schema(
  {
    _id: { type: String, required: true, default: uuid },
    conversation: { type: String, ref: ConversationSchemaName },
    message: { type: String, required: true },
    sender: { type: String, ref: UserSchemaName, required: true },
  },
  {
    timestamps: {
      createdAt: true,
    },
  },
).index({ conversation: 1 });
