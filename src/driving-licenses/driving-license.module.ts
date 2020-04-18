import { DrivingLicenseSchema, DrivingLicenseSchemaName } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { DrivingLicenseController } from './controllers';
import { Module } from '@nestjs/common';
import { DrivingLicenseService } from './services';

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
  providers: [DrivingLicenseService],
})
export class DrivingLicenseModule {}
