export interface UserInterface {
  firstName: string;
  lastName: string;
  email: string;
  isVerified: boolean;
  password?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  salt: string;
}
