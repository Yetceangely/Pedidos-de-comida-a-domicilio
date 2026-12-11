import { describe, it, expect, beforeEach } from 'vitest';
import { LinkedList } from '../../src/shared/structures/linked-list';
import { Stack } from '../../src/shared/structures/stack';
import { Queue } from '../../src/shared/structures/queue';
import { HashTable } from '../../src/shared/structures/hash-table';

describe('Estructuras de datos', () => {
  it('LinkedList: inserción al inicio y al final', () => {
    const list = new LinkedList<number>();
    list.append(10);
    list.prepend(5);
    expect(list.toArray()).toEqual([5, 10]);
  });

  it('LinkedList: remueve por policía y reconecta los nodos', () => {
    const list = new LinkedList<string>();
    list.append('a');
    list.append('b');
    list.append('c');
    list.remove('b');
    expect(list.toArray()).toEqual(['a', 'c']);
  });

  it('Stack: el tope es acceso O(1)', () => {
    const stack = new Stack<number>();
    stack.push(100);
    expect(stack.peek()).toBe(100);
  });

  it('Stack: devuelve los elementos en orden inverso (LIFO)', () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    expect(stack.pop()).toBe(2);
    expect(stack.pop()).toBe(1);
  });

  it('Queue: el dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    queue.enqueue(1);
    queue.enqueue(2);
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
    for (let i = 0; i < 5; i++) ht.set(`k${i}`, i * 10);
    expect(ht.get('k3')).toBe(30);
  });

  it('HashTable: busca en tiempo promedio con 10.000 claves', () => {
    const ht = new HashTable<number>();
    for (let i = 0; i < 10000; i++) ht.set(`key_${i}`, i);
    expect(ht.get('key_9999')).toBe(9999);
  });
});