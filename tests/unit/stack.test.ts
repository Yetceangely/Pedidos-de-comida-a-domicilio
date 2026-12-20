import { describe, it, expect, beforeEach } from 'vitest';
import { Stack } from '../../src/shared/structures/stack';

describe('Stack', () => {
  let stack: Stack<number>;

  beforeEach(() => {
    stack = new Stack<number>();
  });

  it('debe iniciar vacía', () => {
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size).toBe(0);
    expect(stack.peek()).toBeUndefined();
    expect(stack.pop()).toBeUndefined();
  });

  it('debe apilar y consultar el tope con push y peek', () => {
    stack.push(10);
    stack.push(20);
    expect(stack.size).toBe(2);
    expect(stack.isEmpty()).toBe(false);
    expect(stack.peek()).toBe(20);
  });

  it('debe desapilar elementos en orden LIFO con pop', () => {
    stack.push(10);
    stack.push(20);
    stack.push(30);

    expect(stack.pop()).toBe(30);
    expect(stack.pop()).toBe(20);
    expect(stack.size).toBe(1);
    expect(stack.peek()).toBe(10);
  });

  it('debe limpiar la pila con clear', () => {
    stack.push(1);
    stack.push(2);
    stack.clear();

    expect(stack.isEmpty()).toBe(true);
    expect(stack.size).toBe(0);
    expect(stack.peek()).toBeUndefined();
  });
});