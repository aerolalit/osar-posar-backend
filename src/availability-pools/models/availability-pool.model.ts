import { Document } from 'mongoose';
import { UserModel } from './../../users/models';
import { VehicleModel } from './../../vehicles/models';
import { AvailabilityPoolInterface } from './../interfaces';

export interface AvailabilityPoolModel
  extends AvailabilityPoolInterface,
    Document {
  driver: string | UserModel;
  vehicle: string | VehicleModel;
}
