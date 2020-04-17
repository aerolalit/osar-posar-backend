import {
  AddressInfoInterface,
  FamilyInfoInterface,
  IdentityInfoInterface,
  PersonalInfoInterface,
} from './kyc-infos';
import { UserInterface } from './user.interface';
export interface KycInterface {
  addressInfo?: AddressInfoInterface;
  familyInfo?: FamilyInfoInterface;
  identityInfo?: IdentityInfoInterface;
  personalInfo?: PersonalInfoInterface;
  user: UserInterface | string;
}
