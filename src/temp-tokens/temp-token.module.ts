import { TwilioModule } from './../twilio/twilio.module';
import { UserModule } from './../users/user.module';
import { TokenVerificationController } from './controllers/token-verification.controller';
import { TempTokenSchema, TempTokenSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRegistrationListner } from './event-listeners';
import { Module } from '@nestjs/common';
import { MobileNoVerificationTokenService } from './services';

@Module({
  controllers: [TokenVerificationController],
  imports: [
    TwilioModule,
    UserModule,
    MongooseModule.forFeature([
      {
        name: TempTokenSchemaName,
        schema: TempTokenSchema,
      },
    ]),
  ],
  providers: [UserRegistrationListner, MobileNoVerificationTokenService],
})
export class TempTokenModule {}
