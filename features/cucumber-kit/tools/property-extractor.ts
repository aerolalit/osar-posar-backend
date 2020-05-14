import { explode } from './explode';

export class PropertyExtractor {
  public static extract(object: {}, variablePath: string): any {
    const objectNodeList = explode('.', variablePath, 2);

    const field: any = object[objectNodeList[0]];

    if (field === undefined) {
      throw new Error(`Property "${objectNodeList[0]}" not found in:\n${JSON.stringify(object, null, 2)}`);
    }

    if (objectNodeList.length === 1) {
      return field;
    }

    return this.extract(field, objectNodeList[1]);
  }
}
