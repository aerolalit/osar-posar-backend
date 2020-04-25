import { Document } from 'mongoose';
import { UserModel } from './../../users/models';
import { VehicleModel } from './../../vehicles/models';
import { AvailabilityPoolInterface } from './../interfaces';

export interface AvailabilityPoolModel
  extends AvailabilityPoolInterface,
    Document {
  customer?: string | UserModel;
  driver?: string | UserModel;
  owner: string | UserModel;
  vehicle: string | VehicleModel;
}
