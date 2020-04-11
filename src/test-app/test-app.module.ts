import { Module } from '@nestjs/common';
import { TestController } from './controllers/app.controller';
import { TestService } from './services/app.service';

@Module({
  controllers: [TestController],
  imports: [],
  providers: [TestService],
})
export class TestModule {}
