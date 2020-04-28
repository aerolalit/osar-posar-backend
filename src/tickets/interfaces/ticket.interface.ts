import { TicketTypeEnum } from './../enums/ticket-type.enum';
export interface TicketInterface {
  ticketType: TicketTypeEnum;
  refDocId: string;
}
