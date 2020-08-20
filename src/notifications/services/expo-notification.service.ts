import { Injectable, Logger } from '@nestjs/common';
import { Expo, ExpoPushMessage, ExpoPushTicket } from 'expo-server-sdk';
import { UserModel, UserService } from '../../users';

@Injectable()
export class ExpoNotificationService {
  private readonly expo: Expo = new Expo();
  constructor(private readonly userService: UserService, private readonly logger: Logger) {}

  public async sendNotification(
    user: UserModel,
    title: string,
    body: string,
    data?: any,
  ): Promise<void> {
    const expoPushMessages: ExpoPushMessage[] = [];

    expoPushMessages.push(
      ...user.expoTokens.map(token => ({
        to: token,
        title: title,
        body: body,
      })),
    );

    const pushTickets: ExpoPushTicket[] = await this.expo.sendPushNotificationsAsync(
      expoPushMessages,
    );

    if (expoPushMessages.length !== pushTickets.length) {
      this.logger.error('Unhandled Error!');

      return;
    }
    for (let i: number = 0; i < pushTickets.length; i++) {
      if (pushTickets[i].status === 'error') {
        await this.userService.removeExpoToken(user._id, user.expoTokens[i]);
      }
    }

    return;
  }
}
