import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { UserSchemaName } from '../../users/schemas';
import { ConversationSchemaName } from './conversation.schema';

export const MessageSchemaName: string = 'message';

export const MessageSchema: Schema = new Schema(
  {
    _id: { type: String, required: true, default: uuid },
    conversation: { type: String, ref: ConversationSchemaName },
    text: { type: String, required: true },
    system: { type: Boolean, default: false },
    sender: { type: String, ref: UserSchemaName },
  },
  {
    timestamps: {
      createdAt: true,
    },
  },
).index({ conversation: 1 });
