import { Module } from '@nestjs/common';
import { TwilioApiService } from './services';

@Module({
  exports: [TwilioApiService],
  providers: [TwilioApiService],
})
export class TwilioModule {}
