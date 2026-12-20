type HashEntry<V> = [string, V];

export class HashTable<V> {
  private buckets: HashEntry<V>[][];
  private count = 0;

  constructor(initialCapacity = 64) {
    this.buckets = Array.from(
      { length: Math.max(2, initialCapacity) },
      () => []
    );
  }

  private hash(key: string): number {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % this.buckets.length;
  }

  private rehashIfNeeded(): void {
    if (this.count / this.buckets.length > 0.75) {
      const oldBuckets = this.buckets;
      this.buckets = Array.from(
        { length: oldBuckets.length * 2 },
        () => []
      );
      this.count = 0;

      for (const bucket of oldBuckets) {
        for (const [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }

  set(key: string, value: V): void {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.count++;
    this.rehashIfNeeded();
  }

  get(key: string): V | undefined {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry[0] === key) {
        return entry[1];
      }
    }

    return undefined;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }

    return false;
  }

  get size(): number {
    return this.count;
  }
}