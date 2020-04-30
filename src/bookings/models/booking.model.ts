import { VehicleModel } from '../../vehicles/models';
import { UserModel } from '../../users/models';
import { Document } from 'mongoose';
import { BookingInterface } from '../interfaces';
export interface BookingModel extends BookingInterface, Document {
  customer: string | UserModel;
  vehicle: string | VehicleModel;
}
