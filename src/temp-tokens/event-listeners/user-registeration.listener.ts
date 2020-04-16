import { UserRegistrationEventInterface } from '../../users/interfaces';
import { USER_REGISTRATION_EVENT } from '../../users/constants';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';

@Injectable()
export class UserRegistrationListner {
  constructor() {}

  @EventListener(USER_REGISTRATION_EVENT)
  public async onUserRegistration(
    data: UserRegistrationEventInterface,
  ): Promise<void> {
    console.log('User REgistered');
  }
}
