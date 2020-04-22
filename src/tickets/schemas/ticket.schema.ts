import { TicketTypeEnum } from './../enums';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const TicketSchemaName: string = 'ticket';

export const TicketSchema: Schema = new Schema(
  {
    _id: { type: String, default: uuid },
    refDocId: { type: String, required: true },
    ticketType: { type: String, enum: Object.values(TicketTypeEnum) },
  },
  {
    timestamps: true,
  },
);
