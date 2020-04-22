import { TicketService } from './services';
import { TicketSchemaName, TicketSchema } from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { LicenseVerificationEventListener } from './event-listeners';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: TicketSchemaName,
        schema: TicketSchema,
      },
    ]),
  ],
  providers: [LicenseVerificationEventListener, TicketService],
})
export class TicketModule {}
