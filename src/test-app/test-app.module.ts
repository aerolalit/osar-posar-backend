import { Module } from '@nestjs/common';
import { TestController } from './controllers/app.controller';
import { TestService } from './services/app.service';

@Module({
  imports: [],
  controllers: [TestController],
  providers: [TestService],
})
export class TestModule { }
