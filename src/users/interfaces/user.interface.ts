export interface UserInterface {
  dob: Date;
  email?: string;
  firstName: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  lastName: string;
  password?: string;
  salt: string;
}
