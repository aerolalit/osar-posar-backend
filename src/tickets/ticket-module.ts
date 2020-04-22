import { DrivingLicenseTicketsController } from './controllers';
import { DrivingLicenseVerificationTicketService } from './services';
import { TicketSchemaName, TicketSchema } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { LicenseVerificationEventListener } from './event-listeners';
import { Module } from '@nestjs/common';

@Module({
  controllers: [DrivingLicenseTicketsController],
  imports: [
    MongooseModule.forFeature([
      {
        name: TicketSchemaName,
        schema: TicketSchema,
      },
    ]),
  ],
  providers: [
    LicenseVerificationEventListener,
    DrivingLicenseVerificationTicketService,
  ],
})
export class TicketModule {}
