import { Document } from 'mongoose';
import { UserModel } from '../../users/models';
import { VehicleModel } from '../../vehicles/models';
import { CalendarInterface } from '../interfaces';

export interface CalendarModel extends CalendarInterface, Document {
  customer?: string | UserModel;
  driver?: string | UserModel;
  owner: string | UserModel;
  vehicle: string | VehicleModel;
}
