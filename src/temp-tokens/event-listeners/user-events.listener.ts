import { ConfigService } from '@nestjs/config';
import { TwilioApiService } from '../../twilio/services';
import { MobileNoVerificationTokenService } from '../services/mobile-no-verification-token.service';
import { UserRegistrationEventInterface } from '../../users/interfaces';
import { USER_REGISTRATION_EVENT } from '../../users/constants';
import { Injectable } from '@nestjs/common';
import { EventListener } from '../../../lib';
import { LOGIN_SUCCESS_EVENT } from '../../../src/auth';

@Injectable()
export class UserEventsListner {
  constructor(
    private readonly mobileNoTokenService: MobileNoVerificationTokenService,
    private readonly twilioApiService: TwilioApiService,
    private readonly configService: ConfigService,
  ) {}

  @EventListener(USER_REGISTRATION_EVENT)
  public async onUserRegistration(data: UserRegistrationEventInterface): Promise<void> {
    await this.sendMobileVerificationCode(data);
  }

  @EventListener(LOGIN_SUCCESS_EVENT)
  public async onLoginSuccess(data: UserRegistrationEventInterface): Promise<void> {
    if (!data.user.isMobileVerified) {
      await this.sendMobileVerificationCode(data);
    }
  }

  private async sendMobileVerificationCode(data: UserRegistrationEventInterface): Promise<void> {
    const plainToken: string = await this.mobileNoTokenService.generateToken(data.user);
    if (this.configService.get<string>('PRODUCTION_MODE') === 'true') {
      await this.twilioApiService.send(
        data.user.mobileNumber,
        `Your osar-posar verification code: ${plainToken}. Don't share this code with anyone.`,
      );
    }

    console.log('Mobile Verification Token: ', plainToken);
  }
}
