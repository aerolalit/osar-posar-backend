import { ConversationInterface } from '../interfaces';
import { Document } from 'mongoose';

export interface ConversationModel extends ConversationInterface, Document {}
