import { BookingBookVoter } from './voters';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingSchema, BookingSchemaName } from './schemas';
import { BookingService } from './services';
import { CalendarModule } from '../calendars';
import { BookingController } from './controllers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [BookingController],
  imports: [
    CalendarModule,
    MongooseModule.forFeature([
      { schema: BookingSchema, name: BookingSchemaName },
    ]),
  ],
  providers: [BookingService, BookingBookVoter],
})
export class BookingRequestModule {}
