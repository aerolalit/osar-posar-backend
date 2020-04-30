import { Document } from 'mongoose';
import { VehicleModel } from '../../vehicles/models';
import { CalendarInterface } from '../interfaces';

export interface CalendarModel extends CalendarInterface, Document {
  vehicle: string | VehicleModel;
}
