import { TwilioModule } from './twilio/twilio.module';
import { RatingModule } from './ratings/rating.module';
import { TransactionModule } from './transactions/transaction.module';
import { EventDispatcherModule, JwtAuthModule } from './../lib';
import { AuthModule } from './auth/auth.module';
import { BookingRequestModule } from './bookings/booking.module';
import { CalendarModule } from './calendars';
import { ConfigModule } from '@nestjs/config';
import { DrivingLicenseModule } from './driving-licenses/driving-license.module';
import { MapsModule } from './maps/maps.module';
import { MediaModule } from './media/media.module';
import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TempTokenModule } from './temp-tokens/temp-token.module';
import { TicketModule } from './tickets/ticket-module';
import { UserModule } from './users/user.module';
import { VehicleModule } from './vehicles/vehicle.module';
import { environment } from './environments/environment';
import { ChatModule } from './chats/chat.module';
import { NotificationModule } from './notifications/notification.module';

@Module({
  imports: [
    MediaModule,
    BookingRequestModule,
    MapsModule,
    AuthModule,
    ChatModule,
    CalendarModule,
    JwtAuthModule,
    NotificationModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DrivingLicenseModule,
    UserModule,
    VehicleModule,
    EventDispatcherModule,
    RatingModule,
    TransactionModule,
    TempTokenModule,
    TicketModule,
    TwilioModule,
    MongooseModule.forRoot(environment.mongodb, {
      useCreateIndex: true,
      useFindAndModify: false,
      useNewUrlParser: true,
    }),
  ],
})
export class AppModule implements NestModule {
  public configure(): MiddlewareConsumer | void {}
}
