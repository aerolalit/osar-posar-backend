import { UserModel } from './../../users/models';
import { VehicleInterface } from './../interfaces';
import { Document } from 'mongoose';

export interface VehicleModel extends VehicleInterface, Document {
  owner: string | UserModel;
  drivers: string[] | UserModel[];
}
