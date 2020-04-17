import { KycSchema, KycSchemaName } from './schemas';
import { KycController } from './controllers/kyc.controller';
import { KycPersonalInfoService } from './services/kyc-infos/kyc-personal-info.service';
import { UserSchemaName, UserSchema } from './schemas/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { UserService, RegistrationService } from './services';
import { UserController } from './controllers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [UserController, KycController],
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
  providers: [RegistrationService, UserService, KycPersonalInfoService],
})
export class UserModule {}
