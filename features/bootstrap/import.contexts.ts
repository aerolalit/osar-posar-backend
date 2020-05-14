import { ContextsResolver } from '../cucumber-sdk';
import { options } from './options';

ContextsResolver.resolve(options.contexts);
