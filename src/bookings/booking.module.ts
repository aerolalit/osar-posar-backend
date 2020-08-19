import { TransactionModule } from './../transactions/transaction.module';
import { VehicleModule } from './../vehicles';
import { MapsModule } from './../maps';
import { BookingSchema, BookingSchemaName } from './schemas';
import { BookingService, InboxService } from './services';
import { BookingBookVoter, BookingCancelVoter } from './voters';
import { BookingController, InboxController } from './controllers';
import { CalendarModule } from '../calendars/calendar.module';
import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatModule } from '../../src/chats/chat.module';
import { NotificationModule } from '../notifications/notification.module';
import { UserModule } from '../users';

@Module({
  controllers: [BookingController, InboxController],
  exports: [BookingService],
  imports: [
    forwardRef(() => CalendarModule),
    NotificationModule,
    UserModule,
    ChatModule,
    TransactionModule,
    MapsModule,
    VehicleModule,
    MongooseModule.forFeature([{ schema: BookingSchema, name: BookingSchemaName }]),
  ],
  providers: [BookingService, BookingBookVoter, BookingCancelVoter, InboxService],
})
export class BookingRequestModule {}
