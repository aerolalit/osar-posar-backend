import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { AvailabilityPoolService } from './services';
import { VehicleRegistrationListner } from './event-listeners';
import { AvailabilityPoolSchemaName, AvailabilityPoolSchema } from './schemas';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: AvailabilityPoolSchemaName,
        schema: AvailabilityPoolSchema,
      },
    ]),
  ],
  providers: [AvailabilityPoolService, VehicleRegistrationListner],
})
export class AvailabilityPoolModule {}
