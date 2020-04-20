import { ParamData, PipeTransform, RouteParamMetadata } from '@nestjs/common';
import {
  CUSTOM_ROUTE_AGRS_METADATA,
  ROUTE_ARGS_METADATA,
} from '@nestjs/common/constants';
import { RouteParamtypes } from '@nestjs/common/enums/route-paramtypes.enum';
import { CustomParamFactory, Type } from '@nestjs/common/interfaces';
import { RuntimeException } from '@nestjs/core/errors/exceptions/runtime.exception';
import { ModelFindPipe } from './model-find.pipe';
import { ModelNamePipe } from './model-name.pipe';

export const defaultIdentifier = 'id';

export function ParamModel(
  placeholder: string | object,
  model: string,
  strict: boolean = true,
  field?: string,
) {
  if (field) {
    throw new RuntimeException(
      `ParamModel: do not use 'field' argument for custom search. ` +
        `You used "${field}" with placeholder ${JSON.stringify(
          placeholder,
        )}. ` +
        `Use placeholder argument as { ${field}: ':${placeholder}' } instead.`,
    );
  }

  return createPipesRouteParamDecorator(RouteParamtypes.PARAM)(
    placeholder,
    model,
    strict,
  );
}

const ParametersExtractor = (data: string | object, req) => {
  // TODO  figure out why req.params === undefined
  return req.params ? req.params : req.args[0].params;
};

const createPipesRouteParamDecorator = (paramtype: RouteParamtypes) => {
  return (
    placeholder: string | object,
    model: string,
    strict: boolean,
  ): ParameterDecorator => {
    return (target, key, index) => {
      const args =
        Reflect.getMetadata(ROUTE_ARGS_METADATA, target.constructor, key) || {};
      const pipes: Array<Type<PipeTransform> | PipeTransform> = [];

      pipes.push(new ModelNamePipe(placeholder, model, strict));
      pipes.push(ModelFindPipe);

      Reflect.defineMetadata(
        ROUTE_ARGS_METADATA,
        assignMetadata(
          args,
          paramtype,
          index,
          ParametersExtractor,
          placeholder,
          ...pipes,
        ),
        target.constructor,
        key,
      );
    };
  };
};

const assignMetadata = (
  args: RouteParamMetadata,
  paramtype: RouteParamtypes,
  index: number,
  factory: CustomParamFactory,
  data?: ParamData,
  ...pipes: Array<Type<PipeTransform> | PipeTransform>
) => ({
  ...args,
  [`${paramtype}${CUSTOM_ROUTE_AGRS_METADATA}:${index}`]: {
    index,
    factory,
    data,
    pipes,
  },
});
