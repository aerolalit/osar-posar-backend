import { Document } from 'mongoose';
import { BookingInterface } from '../interfaces';
export interface BookingModel extends BookingInterface, Document {}
