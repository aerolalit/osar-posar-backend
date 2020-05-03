import { BookingRequestModule } from './bookings/booking.module';
import { MapsModule } from './maps/maps.module';
import { TicketModule } from './tickets/ticket-module';
import { CalendarModule } from './calendars';
import { VehicleModule } from './vehicles/vehicle.module';
import { JwtAuthModule, EventDispatcherModule } from './../lib';
import { DrivingLicenseModule } from './driving-licenses/driving-license.module';
import { TempTokenModule } from './temp-tokens/temp-token.module';
import { UserModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { environment } from './environments/environment';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    BookingRequestModule,
    MapsModule,
    AuthModule,
    CalendarModule,
    JwtAuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DrivingLicenseModule,
    UserModule,
    VehicleModule,
    EventDispatcherModule,
    TempTokenModule,
    TicketModule,
    MongooseModule.forRoot(environment.mongodb, {
      useCreateIndex: true,
      useFindAndModify: false,
      useNewUrlParser: true,
    }),
  ],
})
export class AppModule {}
