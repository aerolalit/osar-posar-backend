import { CatModule } from './cats/cat.module';
import { MongooseModule } from '@nestjs/mongoose';
import { environment } from './environments/environment';
import { Module } from '@nestjs/common';
import { TestModule } from './test-app';

@Module({
  imports: [
    CatModule,
    TestModule,
    MongooseModule.forRoot(
      environment.mongodb,
      {
        useCreateIndex: true,
        useNewUrlParser: true,
      },
    ),
  ]
})
export class AppModule { }
