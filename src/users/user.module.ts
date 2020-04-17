import { KycSchema, KycSchemaName } from './schemas';
import { UserSchemaName, UserSchema } from './schemas/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import {
  UserService,
  RegistrationService,
  KycIdentityInfoService,
  KycPersonalInfoService,
} from './services';
import {
  UserController,
  KycIdentityInfoController,
  KycPersonalInfoController,
} from './controllers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [
    UserController,
    KycIdentityInfoController,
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
    KycPersonalInfoService,
    KycIdentityInfoService,
  ],
})
export class UserModule {}
