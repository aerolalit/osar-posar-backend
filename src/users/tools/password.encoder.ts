import * as crypto from 'crypto';
import * as pbkdf2 from 'pbkdf2';

export class PasswordEncoder {
  private static iterations: number = 5555;
  private static keyLength: number = 55;

  public static salt(): string {
    return crypto.randomBytes(32).toString('base64');
  }

  public static encodePassword(password: string, salt: string): string {
    return pbkdf2
      .pbkdf2Sync(password, salt, this.iterations, this.keyLength, 'sha512')
      .toString('base64');
  }

  public static isPasswordValid(
    password: string,
    salt: string,
    hash: string,
  ): boolean {
    return (
      password && salt && hash && hash === this.encodePassword(password, salt)
    );
  }
}
