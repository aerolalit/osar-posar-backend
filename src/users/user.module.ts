import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import {
  KycSchema,
  KycSchemaName,
  UserSchemaName,
  UserSchema,
} from './schemas';
import {
  UserService,
  RegistrationService,
  KycIdentityInfoService,
  KycPersonalInfoService,
  KycAddressInfoService,
  KycFamilyInfoService,
} from './services';
import {
  UserController,
  KycIdentityInfoController,
  KycPersonalInfoController,
  KycAddressInfoController,
  KycFamilyInfoController,
} from './controllers';

@Module({
  controllers: [
    UserController,
    KycAddressInfoController,
    KycIdentityInfoController,
    KycFamilyInfoController,
    KycPersonalInfoController,
  ],
  exports: [UserService],
  imports: [
    MongooseModule.forFeature([
      {
        name: UserSchemaName,
        schema: UserSchema,
      },
      {
        name: KycSchemaName,
        schema: KycSchema,
      },
    ]),
  ],
  providers: [
    RegistrationService,
    UserService,
    KycAddressInfoService,
    KycIdentityInfoService,
    KycFamilyInfoService,
    KycPersonalInfoService,
  ],
})
export class UserModule {}
