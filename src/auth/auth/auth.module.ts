import {
  RefreshTokenSchemaName,
  RefreshTokenSchema,
} from './schemas/refresh-token.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Module, forwardRef } from '@nestjs/common';
import { UserModule } from './../users/user.module';
import { AuthService, TokenService, TokenGenerationService } from './services';
import { AuthController } from './contollers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [AuthController],
  imports: [
    forwardRef((): any => UserModule),
    MongooseModule.forFeature([
      {
        name: RefreshTokenSchemaName,
        schema: RefreshTokenSchema,
      },
    ]),
    JwtModule.register({
      secret: 'secretKey',
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, TokenService, TokenGenerationService],
})
export class AuthModule {}
