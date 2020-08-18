import { Module } from '@nestjs/common';
import { MessageService, ConversationService } from './services';
import { VehicleModule } from '../../src/vehicles';
import { MongooseModule } from '@nestjs/mongoose';
import {
  MessageSchemaName,
  MessageSchema,
  ConversationSchema,
  ConversationSchemaName,
} from './schemas';
import { MessageCreateVoter } from './voters';
import { ConversationController, MessageController } from './controllers';
import { UserModule } from '../users';
import { NotificationModule } from '../notifications/notification.module';

@Module({
  controllers: [ConversationController, MessageController],
  exports: [MessageService, ConversationService],
  imports: [
    NotificationModule,
    VehicleModule,
    UserModule,
    MongooseModule.forFeature([
      {
        schema: MessageSchema,
        name: MessageSchemaName,
      },
      {
        schema: ConversationSchema,
        name: ConversationSchemaName,
      },
    ]),
  ],
  providers: [MessageService, ConversationService, MessageCreateVoter],
})
export class ChatModule {}
