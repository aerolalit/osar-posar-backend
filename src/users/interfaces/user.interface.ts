import { UserRoleInterface } from './user-role.interface';
export interface UserInterface {
  dob: Date;
  email?: string;
  firstName: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  lastName: string;
  mobileNumber: string;
  password?: string;
  salt: string;
  roles: UserRoleInterface[];
}
