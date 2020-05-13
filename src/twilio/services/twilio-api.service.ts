import { ConfigService } from '@nestjs/config';
import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import twilio from 'twilio';
import { IncomingPhoneNumberInstance } from 'twilio/lib/rest/api/v2010/account/incomingPhoneNumber';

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
    const purchasedPhoneNumbers: string[] = await this.getPurchasedNumbers();
    if (!purchasedPhoneNumbers.length) {
      throw new InternalServerErrorException(
        'Something Went Wrong. Notify admin with Error Code: 1002',
      );
    }
    try {
      await this.twilioClient.messages.create({
        body: message,
        from: purchasedPhoneNumbers[0],
        to: mobileNumber,
      });
    } catch (err) {
      if (err.code) {
        throw new BadRequestException(`${mobileNumber} is not a mobile Number.`);
      }
    }
  }

  public async getPurchasedNumbers(): Promise<string[]> {
    const phoneNumberInstances: IncomingPhoneNumberInstance[] = await this.twilioClient.incomingPhoneNumbers.list(
      { limit: 5 },
    );

    return phoneNumberInstances.map(
      (instance: IncomingPhoneNumberInstance): string => instance.phoneNumber,
    );
  }
}
