import { AuthorizationCheckerService } from './services';
import { Module, Global } from '@nestjs/common';

@Global()
@Module({
  exports: [AuthorizationCheckerService],
  providers: [AuthorizationCheckerService],
})
export class JwtAuthModule {}
