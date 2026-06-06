export class XorShift32 {
  private state: number;

  constructor(seed: number) {
    this.state = seed || 1;
  }

  nextInt(): number {
    let x = this.state;

    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;

    this.state = x >>> 0;
    return this.state;
  }

  random(): number {
    return this.nextInt() / 4294967296;
  }
}