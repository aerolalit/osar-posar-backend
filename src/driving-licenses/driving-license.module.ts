import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DrivingLicenseSchema, DrivingLicenseSchemaName } from './schemas';
import { DrivingLicenseController } from './controllers';
import { DrivingLicenseService } from './services';
import {
  DrivingLicenseCreateVoter,
  DrivingLicenseReadAllVoter,
  DrivingLicenseReadVoter,
  DrivingLicenseUpdateVoter,
  DrivingLicenseDeleteVoter,
} from './voters';

@Module({
  controllers: [DrivingLicenseController],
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
    DrivingLicenseCreateVoter,
    DrivingLicenseReadVoter,
    DrivingLicenseReadAllVoter,
    DrivingLicenseUpdateVoter,
    DrivingLicenseDeleteVoter,
  ],
})
export class DrivingLicenseModule {}
