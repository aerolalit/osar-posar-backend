import { JwtAuthService } from './services/jwt-auth.service';
import { environment } from './../environments';
import { JwtStrategy, RefreshStrategy } from './stratagies';
import {
  RefreshTokenSchemaName,
  RefreshTokenSchema,
} from './schemas/refresh-token.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Module, forwardRef } from '@nestjs/common';
import { UserModule } from '../users/user.module';
import { AuthService, TokenService, TokenGenerationService } from './services';
import { AuthController } from './controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [AuthController],
  exports: [TokenService],
  imports: [
    forwardRef((): any => UserModule),
    MongooseModule.forFeature([
      {
        name: RefreshTokenSchemaName,
        schema: RefreshTokenSchema,
      },
    ]),
    JwtModule.register({
      secret: environment.jwtOptions.secretOrPrivateKey,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [
    AuthService,
    TokenService,
    TokenGenerationService,
    JwtStrategy,
    RefreshStrategy,
    JwtAuthService,
  ],
})
export class AuthModule {}
