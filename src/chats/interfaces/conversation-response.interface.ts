import { MessageInterface } from './message.interface';
import { ConversationModel } from '../models';

export interface ConversationResponseInterface extends ConversationModel {
  vehicleTitle?: string;
}
