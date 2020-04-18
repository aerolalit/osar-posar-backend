import { UserModel } from './../../users/models';
import { Document } from 'mongoose';
import { DrivingLicenseInterface } from './../interfaces';

export interface DrivingLicenseModel extends DrivingLicenseInterface, Document {
  user: string | UserModel;
}
