import {
  DriverRegistrationListner,
  VehicleRegistrationListner,
} from './event-listeners';
import { CalendarController } from './controllers';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { CalendarService } from './services';
import { AvailabilityPoolSchemaName, AvailabilityPoolSchema } from './schemas';

@Module({
  controllers: [CalendarController],
  imports: [
    MongooseModule.forFeature([
      {
        name: AvailabilityPoolSchemaName,
        schema: AvailabilityPoolSchema,
      },
    ]),
  ],
  providers: [
    DriverRegistrationListner,
    VehicleRegistrationListner,
    CalendarService,
  ],
})
export class AvailabilityPoolModule {}
