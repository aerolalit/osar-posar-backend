import { UserModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [AuthModule, UserModule],
})
export class AuthAppModule {}
