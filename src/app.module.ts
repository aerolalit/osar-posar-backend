import { UserModule } from './users/user.module';
import { AuthModule } from './auth/auth.module';
import { CatModule } from './cats/cat.module';
import { MongooseModule } from '@nestjs/mongoose';
import { environment } from './environments/environment';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TestModule } from './test-app';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CatModule,
    TestModule,
    AuthModule,
    UserModule,
    MongooseModule.forRoot(environment.mongodb, {
      useCreateIndex: true,
      useNewUrlParser: true,
    }),
  ],
})
export class AppModule {}
