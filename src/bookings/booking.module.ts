import { TransactionModule } from './../transactions/transaction.module';
import { VehicleModule } from './../vehicles';
import { MapsModule } from './../maps';
import { BookingSchema, BookingSchemaName } from './schemas';
import { BookingService, InboxService } from './services';
import { BookingBookVoter, BookingCancelVoter } from './voters';
import { BookingController, InboxController } from './controllers';
import { CalendarModule } from '../calendars';
import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  controllers: [BookingController, InboxController],
  imports: [
    CalendarModule,
    TransactionModule,
    MapsModule,
    VehicleModule,
    MongooseModule.forFeature([{ schema: BookingSchema, name: BookingSchemaName }]),
  ],
  providers: [BookingService, BookingBookVoter, BookingCancelVoter, InboxService],
})
export class BookingRequestModule {}
