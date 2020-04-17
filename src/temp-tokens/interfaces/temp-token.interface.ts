import { UserInterface } from './../../users/interfaces';
import { TempTokenTypeEnum } from './../enums';

export interface TempTokenInterface {
  expiryDate: Date;
  salt: string;
  token: string;
  type: TempTokenTypeEnum;
  user: UserInterface | string;
}
