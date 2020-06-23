import { MessageInterface } from '../interfaces';
import { Document } from 'mongoose';

export interface MessageModel extends MessageInterface, Document {}
