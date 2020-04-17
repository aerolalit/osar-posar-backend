import { FamilyInfoSchema } from './kyc-infos/family-info.schema';
import { IdentityInfoSchema } from './kyc-infos/identity-info.schema';
import { AddressInfoSchema } from './kyc-infos/address-info.schema';
import { PersonalInfoSchema } from './kyc-infos/personal-info.schma';
import { UserSchemaName } from './user.schema';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';

export const KycSchemaName: string = 'kyc';

export const KycSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  addressInfo: AddressInfoSchema,
  familyInfo: FamilyInfoSchema,
  identityInfo: IdentityInfoSchema,
  personalInfo: PersonalInfoSchema,
  user: { type: String, required: true, ref: UserSchemaName },
});
