import { DrivingLicenseReadVoter } from './voters/driving-license-read.voter';
import { DrivingLicenseSchema, DrivingLicenseSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { DrivingLicenseController } from './controllers';
import { Module } from '@nestjs/common';
import { DrivingLicenseService } from './services';
import { DrivingLicenseCreateVoter } from './voters';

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
  ],
})
export class DrivingLicenseModule {}
