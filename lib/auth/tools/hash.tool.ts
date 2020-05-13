import * as crypto from 'crypto';

export class Hash {
  public static generate(word: string): string | undefined {
    if (!word) {
      return;
    }

    const salt: string = '2eeb2718-0bb4-4e2d-a326-dd041490712c';

    return crypto
      .createHash('sha256')
      .update(salt + word)
      .digest('hex');
  }
}
