import { ConversationInterface } from './conversation.interface';

export interface ConversationResponseInterface extends ConversationInterface {
  _id: string;
  vehicleTitle?: string;
}
