import { JwtAuthService, JwtStrategy, TokensGenerationService } from '../../lib';
import { environment } from './../environments';
import { RefreshStrategy } from './stratagies';
import { RefreshTokenSchemaName, RefreshTokenSchema } from './schemas/refresh-token.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Module, forwardRef } from '@nestjs/common';
import { UserModule } from '../users/user.module';
import { AuthService, TokenService } from './services';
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
    TokensGenerationService,
    JwtStrategy,
    RefreshStrategy,
    JwtAuthService,
  ],
})
export class AuthModule {}
