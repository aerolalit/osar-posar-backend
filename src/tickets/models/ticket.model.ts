import { TicketInterface } from './../interfaces';
import { Document } from 'mongoose';

export interface TicketModel extends TicketInterface, Document {}
