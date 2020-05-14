import { INestApplication, Logger, NestModule, Type } from '@nestjs/common';
import { AbstractHttpAdapter } from '@nestjs/core';
import { Test, TestingModule, TestingModuleBuilder } from '@nestjs/testing';
// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import * as fastify from 'fastify';

import { AppConfiguratorInterface, DefaultConfigurator } from './application';
import { CucumberOptionsInterface } from './cucumber-options.interface';
import { ProxyLogger } from './logging';
import { ProviderInterface } from './provider.interface';

export abstract class AbstractWorld {
  public attach: any;
  public parameters: any;
  protected initialized: boolean = false;
  protected appModule: Type<NestModule>;
  protected options: CucumberOptionsInterface;
  protected logger: Logger;
  protected application: INestApplication;

  protected appConfigurator: AppConfiguratorInterface;
  protected httpAdapter: {
    class: Type<AbstractHttpAdapter>;
    options: fastify.ServerOptions | null;
  };
  protected providers: Map<string, any>;

  protected constructor(
    { attach, parameters }: { attach: any; parameters: any },
    appModule: Type<NestModule>,
    options: CucumberOptionsInterface,
  ) {
    this.attach = attach;
    this.parameters = parameters;
    this.appModule = appModule;
    this.options = options;
    this.logger = new ProxyLogger();
    this.httpAdapter = options.httpAdapter;

    this.providers = new Map();
    for (const providerClass of options.providers) {
      this.registerProvider(providerClass);
    }

    const appConfiguratorClass: Type<AppConfiguratorInterface> = options.appConfigurator
      ? options.appConfigurator
      : DefaultConfigurator;
    this.appConfigurator = new appConfiguratorClass();
  }

  public async init(scenario: HookScenarioResult): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.initialized = true;

    const builder: TestingModuleBuilder = Test.createTestingModule({
      imports: [this.appModule],
    });

    for (const [, provider] of this.providers) {
      await provider.configure(builder, scenario);
    }

    const module: TestingModule = await builder.compile();
    this.application = module.createNestApplication(
      this.httpAdapter ? new this.httpAdapter.class(this.httpAdapter.options) : null,
    );
    this.application.useLogger(new ProxyLogger());
    this.appConfigurator.setup(this.application);
    await this.application.init();
    this.application.getHttpAdapter().getInstance().ready &&
      (await this.application
        .getHttpAdapter()
        .getInstance()
        .ready());

    for (const [, provider] of this.providers) {
      await provider.setup(this.application, this.logger);
    }
  }

  public async close(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.initialized = false;

    await this.application.close();

    for (const [, provider] of this.providers) {
      provider.close();
    }
  }

  public getLogger(): Logger {
    return this.logger;
  }

  public getProvider<T extends ProviderInterface>(providerName: string): T {
    if (!this.providers.has(providerName)) {
      throw new Error(`Provider "${providerName}" was not registered`);
    }

    return this.providers.get(providerName);
  }

  public getApplication(): INestApplication {
    return this.application;
  }

  private registerProvider(providerClass: Type<ProviderInterface>): void {
    const provider: ProviderInterface = new providerClass(this.options);
    this.providers.set(provider.getName(), provider);
  }
}
