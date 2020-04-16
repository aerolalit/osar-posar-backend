import { UserModel } from './../../users/models/user.model';
import { TempTokenInterface } from './../interfaces';
import { Document } from 'mongoose';

export interface TempTokenModel extends TempTokenInterface, Document {
  user: UserModel | string;
}
