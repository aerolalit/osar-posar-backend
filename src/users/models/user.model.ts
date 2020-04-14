import { UserInterface } from '../interfaces/user.interface';
import { Document } from 'mongoose';

export interface UserModel extends UserInterface, Document {}
