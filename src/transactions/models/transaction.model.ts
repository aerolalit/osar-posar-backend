import { TransactionInterface } from '../interfaces';
import { Document } from 'mongoose';

export interface TransactionModel extends TransactionInterface, Document {}
