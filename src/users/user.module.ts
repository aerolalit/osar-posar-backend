import {
  KycAddressInfoController,
  KycFamilyInfoController,
  KycIdentityInfoController,
  KycPersonalInfoController,
  UserController,
  KycController,
} from './controllers';
import {
  KycAddressInfoService,
  KycFamilyInfoService,
  KycIdentityInfoService,
  KycPersonalInfoService,
  RegistrationService,
  UserService,
  KycService,
} from './services';
import { KycSchema, KycSchemaName, UserSchema, UserSchemaName } from './schemas';
import { Module, forwardRef } from '@nestjs/common';

import { AuthModule } from './../auth/auth.module';
import { MediaModule } from './../media/media.module';
import { MongooseModule } from '@nestjs/mongoose';
import { VehicleEventListener } from './event-listeners';
import { UserUpdateVoter } from './voters';

@Module({
  controllers: [
    UserController,
    KycController,
    KycAddressInfoController,
    KycIdentityInfoController,
    KycFamilyInfoController,
    KycPersonalInfoController,
  ],
  exports: [UserService],
  imports: [
    MediaModule,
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
    forwardRef((): any => AuthModule),
  ],
  providers: [
    RegistrationService,
    UserService,
    KycService,
    KycAddressInfoService,
    KycIdentityInfoService,
    KycFamilyInfoService,
    KycPersonalInfoService,
    VehicleEventListener,
    UserUpdateVoter,
  ],
})
export class UserModule {}
