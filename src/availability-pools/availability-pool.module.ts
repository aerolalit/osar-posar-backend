import { CalendarController } from './controllers';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { AvailabilityPoolService, CalendarService } from './services';
import { VehicleRegistrationListner } from './event-listeners';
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
    AvailabilityPoolService,
    VehicleRegistrationListner,
    CalendarService,
  ],
})
export class AvailabilityPoolModule {}
