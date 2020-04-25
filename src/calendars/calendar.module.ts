import { VehicleEventsListener } from './event-listeners';
import { CalendarController, VehicleSearchController } from './controllers';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { CalendarService, VehicleSearchService } from './services';
import { CalendarSchemaName, CalendarSchema } from './schemas';

@Module({
  controllers: [VehicleSearchController, CalendarController],
  imports: [
    MongooseModule.forFeature([
      {
        name: CalendarSchemaName,
        schema: CalendarSchema,
      },
    ]),
  ],
  providers: [VehicleEventsListener, CalendarService, VehicleSearchService],
})
export class CalendarModule {}
