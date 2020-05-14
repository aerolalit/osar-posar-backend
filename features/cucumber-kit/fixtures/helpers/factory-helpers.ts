import { generate } from 'shortid';

export function uniqueString(): string {
  return generate();
}

export class SequenceGenerator {
  private offset: number = 0;

  constructor(
    private startValue: number = 0,
    private step: number = 1,
    private startDate = new Date(),
  ) {}

  public next(): void {
    this.offset += this.step;
  }

  public get current(): number {
    return this.startValue + this.offset;
  }

  public get currentDate(): Date {
    return new Date(this.startDate.getTime() + this.current);
  }
}
