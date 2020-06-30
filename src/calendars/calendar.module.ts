import { VehicleModule } from './../vehicles/vehicle.module';
import { MapsModule } from './../maps/maps.module';
import { VehicleEventsListener } from './event-listeners';
import { CalendarController, VehicleSearchController } from './controllers';
import { MongooseModule } from '@nestjs/mongoose';
import { Module, forwardRef } from '@nestjs/common';
import { CalendarService, VehicleSearchService } from './services';
import { CalendarSchemaName, CalendarSchema } from './schemas';
import { BookingRequestModule } from '../../src/bookings';
import { ChatModule } from '../../src/chats/chat.module';

@Module({
  controllers: [VehicleSearchController, CalendarController],
  exports: [CalendarService],
  imports: [
    forwardRef(() => BookingRequestModule),
    ChatModule,
    MapsModule,
    VehicleModule,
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
