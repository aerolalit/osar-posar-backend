import { UserInterface } from './user.interface';
import { UserModel } from '../models';

export interface UserRegistrationEventInterface {
  user: UserModel;
}
