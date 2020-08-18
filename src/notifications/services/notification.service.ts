import { Injectable } from '@nestjs/common';
import { UserModel, UserService } from '../../users';
import { ExpoNotificationService } from './expo-notification.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly expoNotificationService: ExpoNotificationService,
    private readonly userService: UserService,
  ) {}

  public async sendNotification(
    userIds: string[] | string,
    title: string,
    body: string,
    data?: any,
  ) {
    let uids: string[] = Array.isArray(userIds) ? userIds : [userIds];

    const userIdSet: Set<string> = new Set();
    uids.forEach(_uid => userIdSet.add(_uid));

    uids = [...uids]; // unique user _id s

    const users: UserModel[] = await Promise.all(
      uids.map(_id => this.userService.findOneById(_id)),
    );
    const res = await Promise.all(
      users.map(user => this.expoNotificationService.sendNotification(user, title, body)),
    );
  }
}
