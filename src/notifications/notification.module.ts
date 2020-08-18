import { Module } from '@nestjs/common';
import { ExpoNotificationService } from './services';
import { NotificationService } from './services';
import { UserModule } from '../users';

@Module({
  providers: [ExpoNotificationService, NotificationService],
  imports: [UserModule],
  exports: [ExpoNotificationService, NotificationService],
})
export class NotificationModule {}
