import { UserModule } from './../users/user.module';
import { AuthService } from './services/auth.service';
import { AuthController } from './contollers/auth.controller';
import { Module, forwardRef } from '@nestjs/common';

@Module({
  controllers: [AuthController],
  imports: [forwardRef((): any => UserModule)],
  providers: [AuthService],
})
export class AuthModule { }
