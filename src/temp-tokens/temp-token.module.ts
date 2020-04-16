import { UserRegistrationListner } from './event-listeners';
import { Module } from '@nestjs/common';

@Module({
  providers: [UserRegistrationListner],
})
export class TempTokenModule {}
