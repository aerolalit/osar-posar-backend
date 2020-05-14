import { trim } from 'lodash';
import { explode, PropertyExtractor } from '../tools';
import { PLACEHOLDER_PATTERN } from './placeholder.const';

export class SharedStorage {
  private static storage: {} = {};

  public static set(key: string, value: any): void {
    this.storage[key] = value;
  }

  public static get(key: string): any {
    return this.storage[key] ? this.storage[key] : null;
  }

  public static clear(): void {
    this.storage = {};
  }

  public static getByPath(variablePath: string): any {
    const objectNodeList: string[] = explode('.', variablePath, 2);

    const object: any = this.get(objectNodeList[0]);

    if (objectNodeList.length === 1) {
      return this.get(variablePath);
    }

    return PropertyExtractor.extract(object, objectNodeList[1]);
  }

  public static getStringByPath(variablePath: string): string {
    const value: any = this.getByPath(variablePath);

    return String(JSON.parse(JSON.stringify(value)));
  }

  public static replacePlaceholders(value: string): string {
    let processed: string = String(value);
    let foundPlaceholders: {} = this.findStringPlaceholders(processed);

    do {
      for (const placeholder in foundPlaceholders) {
        if (foundPlaceholders[placeholder]) {
          processed = processed.replace(
            new RegExp(placeholder, 'g'),
            this.getStringByPath(foundPlaceholders[placeholder]),
          );
        }
      }

      foundPlaceholders = this.findStringPlaceholders(processed);
    } while (Object.keys(foundPlaceholders).length);

    return processed;
  }

  public static findStringPlaceholders(value: string): {} {
    const placeholderList: {} = {};
    const matches: string[] = value.match(PLACEHOLDER_PATTERN) || [];

    for (const match of matches) {
      placeholderList[match] = trim(match, ' {}');
    }

    return placeholderList;
  }
}
