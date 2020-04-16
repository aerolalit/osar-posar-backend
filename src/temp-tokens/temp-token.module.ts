import { TempTokenSchema, TempTokenSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRegistrationListner } from './event-listeners';
import { Module } from '@nestjs/common';
import {
  TempTokenBaseService,
  MobileNoVerificationTokenService,
} from './services';

@Module({
  imports: [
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
