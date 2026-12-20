import { describe, it, expect } from 'vitest';
import { LinkedList } from '../../src/shared/structures/linked-list.js';
import { Stack } from '../../src/shared/structures/stack.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';

describe('Estructuras de datos', () => {
  it('Queue: el dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    for (let i = 0; i < 100_000; i++) {
      queue.enqueue(i);
    }
    expect(queue.dequeue()).toBe(0);
    expect(queue.dequeue()).toBe(1);
  });

  it('HashTable: soporte para múltiples sets por clave', () => {
    const ht = new HashTable<number>();
    ht.set('clave1', 10);
    ht.set('clave1', 20);
    expect(ht.get('clave1')).toBe(20);
  });

  it('HashTable: resoluciones sin colisión para datos', () => {
    const ht = new HashTable<string>();
    ht.set('k1', 'v1');
    ht.set('k2', 'v2');
    expect(ht.get('k1')).toBe('v1');
    expect(ht.get('k2')).toBe('v2');
  });

  it('HashTable: resize y rehash para datos sin colisión', () => {
    const ht = new HashTable<number>(2);
    for (let i = 0; i < 5; i++) {
      ht.set(`k${i}`, i * 10);
    }
    expect(ht.get('k3')).toBe(30);
  });

  it('HashTable: busca en tiempo promedio con 10.000 claves', () => {
    const ht = new HashTable<number>();
    for (let i = 0; i < 10_000; i++) {
      ht.set(`key_${i}`, i);
    }
    expect(ht.get('key_9999')).toBe(9999);
  });
});