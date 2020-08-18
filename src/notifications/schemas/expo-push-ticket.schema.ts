import { Schema } from 'mongoose';
import { UserSchemaName } from '../../users';

export const ExpoPushTicketSchemaName: string = 'ExpoPushTicket';

export const ExpoPushTicketSchema: Schema = new Schema({
  _id: { type: String },
  expoToken: { type: String, required: true },
  user: { type: String, ref: UserSchemaName, required: true },
  status: { type: String },
});
