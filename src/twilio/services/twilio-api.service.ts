import { ConfigService } from '@nestjs/config';
import { Injectable, BadRequestException } from '@nestjs/common';
import twilio from 'twilio';

@Injectable()
export class TwilioApiService {
  private twilioClient: twilio.Twilio;

  constructor(private readonly configService: ConfigService) {
    this.twilioClient = new twilio.Twilio(
      configService.get<string>('TWILIO_ACCOUNT_SID'),
      configService.get<string>('TWILIO_AUTH_TOKEN'),
    );
  }

  public async send(mobileNumber: string, message: string): Promise<void> {
    try {
      await this.twilioClient.messages.create({
        body: message,
        from: '+12058594772',
        to: mobileNumber,
      });
    } catch (err) {
      if (err.code) {
        throw new BadRequestException(`${mobileNumber} is not a mobile Number.`);
      }
    }
  }

  public async isMobileNumberReachable(mobileNumber: string): Promise<any> {
    return this.twilioClient.lookups.phoneNumbers(mobileNumber);
  }
}
