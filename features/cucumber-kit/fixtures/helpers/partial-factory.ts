import * as dm from 'deepmerge';

export type DefaultFactory<T> = () => T;
export type PartialFactory<T> = (partial: any) => T;

const overwriteMerge = (destinationArray, sourceArray, options) => sourceArray;

/**
 * Creates a factory that generates objects based on default factory and
 * merges with passed fields
 * @param defaultsFactory a factory that generates default object
 */
export function partialFactory<T>(defaultsFactory: DefaultFactory<T>): PartialFactory<T> {
  return (fields) => dm.all([defaultsFactory(), fields], { arrayMerge: overwriteMerge }) as any;
}
