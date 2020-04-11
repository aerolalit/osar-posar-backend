import { UserSchemaName, UserSchema } from './schemas/user.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { UserService } from './services/user.service';
import { RegistrationService } from './services/registration.service';
import { UserController } from './controllers/user.controller';
import { Module, forwardRef } from '@nestjs/common';

@Module({
  controllers: [UserController],
  exports: [UserService],
  imports: [
    MongooseModule.forFeature([
      {
        name: UserSchemaName,
        schema: UserSchema,
      },
    ]),
  ],
  providers: [RegistrationService, UserService],
})
export class UserModule {}
