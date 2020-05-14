import { Logger } from '@nestjs/common';

type Call = () => void;

export class ProxyLogger extends Logger {
  private static calls: Call[] = [];

  public error(message: any, trace?: string, context?: string): void {
    ProxyLogger.calls.push(() => super.error(message, trace, context));
  }

  public log(message: any, context?: string): void {
    ProxyLogger.calls.push(() => super.log(message, context));
  }

  public warn(message: any, context?: string): void {
    ProxyLogger.calls.push(() => super.warn(message, context));
  }

  public debug(message: any, context?: string): void {
    ProxyLogger.calls.push(() => super.debug(message, context));
  }

  public verbose(message: any, context?: string): void {
    ProxyLogger.calls.push(() => super.verbose(message, context));
  }

  public static printLogs(): void {
    ProxyLogger.calls.forEach((x: Call) => {
      x();
    });

    ProxyLogger.calls = [];
  }
}
