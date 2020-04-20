import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { OptionsInterface } from './options.interface';

@Injectable()
export class ModelNamePipe implements PipeTransform {
  constructor(
    private readonly placeholder: string | object,
    private readonly model: string,
    private readonly strict: boolean,
  ) {}

  public transform(
    params: object,
    metadata: ArgumentMetadata,
  ): OptionsInterface {
    return {
      params: params,
      placeholder: this.placeholder,
      model: this.model,
      strict: this.strict,
    };
  }
}
