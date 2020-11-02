import { Module} from '@nestjs/common';
import { ExpoNotificationService, NotificationService } from './services';
import { UserModule } from '../users';

@Module({
  exports: [ExpoNotificationService, NotificationService],
  imports: [UserModule],
  providers: [ExpoNotificationService, NotificationService],
})
export class NotificationModule {}
