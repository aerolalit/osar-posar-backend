import { Global, Module } from '@nestjs/common';
import { DiscoveryModule } from '@golevelup/nestjs-discovery';
import { EventDispatcher } from './event-dispatcher';

@Global()
@Module({
  imports: [DiscoveryModule],
  providers: [EventDispatcher],
  exports: [EventDispatcher],
})
export class EventDispatcherModule { }
