import { Global, Injectable } from '@nestjs/common';
import { DiscoveredMethodWithMeta, DiscoveryService } from '@golevelup/nestjs-discovery';
import { EVENT_LISTENER_METADATA } from './constants';

@Global()
@Injectable()
export class EventDispatcher {
  private listeners: Map<string, Array<DiscoveredMethodWithMeta<string>>> = new Map();

  constructor(
    private discovery: DiscoveryService,
  ) { }

  public async dispatch(event: string, ...args: any[]): Promise<EventDispatcher> {
    const listeners: Array<DiscoveredMethodWithMeta<string>> = await this.getListeners(event);
    const tasks: Array<Promise<void>> = [];
    for (const listener of listeners) {
      const method = listener.discoveredMethod.methodName;
      const instance = listener.discoveredMethod.parentClass.instance;

      tasks.push(instance[method](...args));
    }

    await Promise.all(tasks);

    return this;
  }

  private async getListeners(event: string): Promise<Array<DiscoveredMethodWithMeta<string>>> {
    let listeners: Array<DiscoveredMethodWithMeta<string>> = this.listeners.get(event);

    if (undefined === listeners) {
      const methods = await this.discovery.providerMethodsWithMetaAtKey<string>(
        EVENT_LISTENER_METADATA,
      );
      listeners = methods.filter(method => method.meta === event);
      this.listeners.set(event, listeners);
    }

    return listeners;
  }
}
