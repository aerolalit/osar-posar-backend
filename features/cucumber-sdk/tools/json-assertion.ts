import { assert } from 'chai';
import { empty } from './empty';
import { conventStringToRegexp } from './string-to-regexp';

export class JsonAssertion {
  public static assertContains(actual: any, expected: any): void {
    if (expected === '*') {
      return;
    }

    if (actual === null && !empty(expected)) {
      expected = JSON.stringify(expected);
      assert.isTrue(false, `Failed asserting that null matches expected "${expected}"`);
    }

    let actualJSON = JSON.parse(JSON.stringify(actual));
    if (typeof expected === 'object') {
      for (const key of Object.keys(expected)) {
        const needle = expected[key];
        assert.hasAnyKeys(actualJSON, [key]);
        this.assertContains(actualJSON[key], needle);
      }

      return;
    }

    if (typeof expected === 'string' && expected.indexOf('*') !== -1) {
      const pattern = conventStringToRegexp(expected);
      assert.match(actual, pattern);

      return;
    }

    if (actual instanceof Date) {
      assert.equal(JSON.stringify(actual), JSON.stringify(expected));
    } else {
      assert.equal(actual, expected);
    }
  }

  public static assertNotContains(actual: any, expected: any): void {
    if (actual === null && !empty(expected)) {
      return;
    }

    assert.isFalse(this.contains(actual, expected));
  }

  public static contains(actual: any, expected: any) {
    try {
      JsonAssertion.assertContains(actual, expected);

      return true;
    } catch (e) {
      return false;
    }
  }
}
