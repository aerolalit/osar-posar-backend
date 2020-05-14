// @ts-ignore
import { After, Before, HookScenarioResult, Status } from 'cucumber';
import { ContextInterface } from '../context.interface';
import { ProxyLogger } from '../logging';

export class LoggerContext implements ContextInterface {
  public resolve(): void {
    After((obj: HookScenarioResult) => {
      if (obj.result.status !== Status.FAILED && obj.result.status !== Status.UNDEFINED) {
        return;
      }

      ProxyLogger.printLogs();
    });
  }
}
