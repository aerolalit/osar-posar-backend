import {
  ArgumentMetadata,
  Injectable,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';
import { RuntimeException } from '@nestjs/core/errors/exceptions/runtime.exception';
import { InjectConnection } from '@nestjs/mongoose';
import { trimStart } from 'lodash';
import { Connection, Document } from 'mongoose';
import { OptionsInterface } from './options.interface';

@Injectable()
export class ModelFindPipe implements PipeTransform {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  public async transform(
    options: OptionsInterface,
    metadata: ArgumentMetadata,
  ): Promise<Document> {
    const searchPattern =
      typeof options.placeholder === 'string'
        ? { _id: options.placeholder }
        : options.placeholder;

    const query: {} = this.replaceWithValues(searchPattern, options.params);
    const model = await this.connection
      .model(options.model)
      .findOne(query)
      .exec();

    if (!model && options.strict) {
      throw new NotFoundException(
        `${options.model} by ${JSON.stringify(query)} not found!`,
      );
    }

    return model;
  }

  private replaceWithValues(pattern: {}, params: {}): {} {
    const query = {};
    for (const key of Object.keys(pattern)) {
      const placeholder: string = trimStart(pattern[key], ':');
      if (!params[placeholder]) {
        throw new RuntimeException(
          `Request does not contain parameter "${placeholder}"`,
        );
      }
      query[key] = params[placeholder];
    }

    return query;
  }
}
