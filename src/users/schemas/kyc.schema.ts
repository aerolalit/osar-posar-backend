import { FamilyInfoSchema } from './kyc-infos/family-info.schema';
import { IdentityInfoSchema } from './kyc-infos/identity-info.schema';
import { AddressInfoSchema } from './kyc-infos/address-info.schema';
import { PersonalInfoSchema } from './kyc-infos/personal-info.schma';
import { UserSchemaName } from './user.schema';
import { Schema } from 'mongoose';

export const KycSchemaName: string = 'kyc';

export const KycSchema: Schema = new Schema({
  addressInfo: AddressInfoSchema,
  familyInfo: FamilyInfoSchema,
  identityInfo: IdentityInfoSchema,
  personalInfo: PersonalInfoSchema,
  user: { type: String, required: true, ref: UserSchemaName },
});
