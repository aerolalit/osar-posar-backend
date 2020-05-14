import { Type } from '@nestjs/common';
import { AbstractHttpAdapter } from '@nestjs/core';
import * as fastify from 'fastify';

import { AppConfiguratorInterface } from './application';
import { ContextInterface } from './context.interface';
import { ProviderInterface } from './provider.interface';

export interface CucumberOptionsInterface {
  appConfigurator?: Type<AppConfiguratorInterface>;
  contexts: Array<Type<ContextInterface>>;
  dataPath?: string;
  httpAdapter?: {
    class: Type<AbstractHttpAdapter>;
    options: fastify.ServerOptions | null;
  };
  fixtures: string;
  mongodb: string;
  providers: Array<Type<ProviderInterface>>;
}
