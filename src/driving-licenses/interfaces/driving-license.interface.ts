import { DrivingLicenseCategoryEnum } from './../enums/driving-license-category.enum';
import { UserInterface } from '../../users';

export interface DrivingLicenseInterface {
  categories: DrivingLicenseCategoryEnum[];
  expiryDate: Date;
  isVerified: boolean;
  issuedBy?: string;
  issuedOn: Date;
  licenseNo: string;
  user: string | UserInterface;
  verificationRequested: boolean;
}
