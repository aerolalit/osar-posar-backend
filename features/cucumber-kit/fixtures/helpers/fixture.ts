import { Type } from '@nestjs/common';
import { Document, Model } from 'mongoose';

import { BaseFixture } from '../base.fixture';

/**
 * Creates a fixture that generates model objects from provided factory
 * @param modelName model name
 * @param factory object factory
 */
export function factoryFixture<T extends Document>(
  modelName: string,
  factory: () => any[],
): Type<BaseFixture> {
  return class Fixture extends BaseFixture {
    public async apply(): Promise<void> {
      const model: Model<T> = this.application.get(modelName);
      const objects = factory();
      await Promise.all(objects.map(o => model.create(o)));
    }
  };
}

/**
 * Creates a simple fixture that generates models from provided objects
 * @param modelName model name
 * @param objects objects to create
 */
export function objectFixture<T extends Document>(
  modelName: string,
  objects: any[],
) {
  return factoryFixture<T>(modelName, () => objects);
}

/**
 * Creates a fixture that generates models based on provided partial objects
 * @param modelName model name
 * @param partialFactory partial factory - a function that accepts partial object and merges them into default
 * @param objects objects to create
 */
export function fixture<T extends Document>(
  modelName: string,
  partialFactory: (partial: any) => any,
  objects: any[],
) {
  return factoryFixture<T>(modelName, () => objects.map(o => partialFactory(o)));
}
