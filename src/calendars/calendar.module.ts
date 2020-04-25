import { VehicleRegistrationListner } from './event-listeners';
import { CalendarController } from './controllers';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { CalendarService } from './services';
import { CalendarSchemaName, CalendarSchema } from './schemas';

@Module({
  controllers: [CalendarController],
  imports: [
    MongooseModule.forFeature([
      {
        name: CalendarSchemaName,
        schema: CalendarSchema,
      },
    ]),
  ],
  providers: [VehicleRegistrationListner, CalendarService],
})
export class CalendarModule {}
