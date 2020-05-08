import { BookingSchema, BookingSchemaName } from './schemas';
import { BookingService, InboxService } from './services';
import { BookingBookVoter, BookingCancelVoter } from './voters';
import { BookingController } from './controllers';
import { CalendarModule } from '../calendars';
import { InboxController } from './controllers/inbox.controller';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  controllers: [BookingController, InboxController],
  imports: [
    CalendarModule,
    MongooseModule.forFeature([{ schema: BookingSchema, name: BookingSchemaName }]),
  ],
  providers: [BookingService, BookingBookVoter, BookingCancelVoter, InboxService],
})
export class BookingRequestModule {}
