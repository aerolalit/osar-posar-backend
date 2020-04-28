import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DrivingLicenseSchema, DrivingLicenseSchemaName } from './schemas';
import {
  DrivingLicenseController,
  DrivingLicenseVerificationController,
} from './controllers';
import {
  DrivingLicenseService,
  DrivingLicenseVerificationService,
} from './services';
import {
  DrivingLicenseCreateVoter,
  DrivingLicenseReadAllVoter,
  DrivingLicenseReadVoter,
  DrivingLicenseUpdateVoter,
  DrivingLicenseDeleteVoter,
} from './voters';

@Module({
  controllers: [DrivingLicenseController, DrivingLicenseVerificationController],
  imports: [
    MongooseModule.forFeature([
      {
        name: DrivingLicenseSchemaName,
        schema: DrivingLicenseSchema,
      },
    ]),
  ],
  providers: [
    DrivingLicenseService,
    DrivingLicenseVerificationService,
    DrivingLicenseCreateVoter,
    DrivingLicenseReadVoter,
    DrivingLicenseReadAllVoter,
    DrivingLicenseUpdateVoter,
    DrivingLicenseDeleteVoter,
  ],
})
export class DrivingLicenseModule {}
