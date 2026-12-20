import { describe, expect, it } from 'vitest';
import { bubbleSort } from '../../src/shared/algorithms/sort.js';
import { binarySearch } from '../../src/shared/algorithms/search.js';

const byNumber = (a: number, b: number) => a - b;

describe('bubbleSort (ejemplo resuelto)', () => {
  it('ordena números de menor a mayor', () => {
    expect(bubbleSort([5, 3, 8, 1, 9, 2], byNumber)).toEqual([1, 2, 3, 5, 8, 9]);
  });

  it('no modifica el arreglo original', () => {
    const original = [3, 1, 2];
    bubbleSort(original, byNumber);
    expect(original).toEqual([3, 1, 2]);
  });

  it('maneja arreglos vacíos, de un elemento y con repetidos', () => {
    expect(bubbleSort([], byNumber)).toEqual([]);
    expect(bubbleSort([7], byNumber)).toEqual([7]);
    expect(bubbleSort([2, 1, 2, 1], byNumber)).toEqual([1, 1, 2, 2]);
  });

  it('ordena objetos por cualquier criterio', () => {
    const people = [
      { name: 'Ana', age: 30 },
      { name: 'Luis', age: 21 },
    ];
    expect(bubbleSort(people, (a, b) => a.age - b.age).map((p) => p.name)).toEqual([
      'Luis',
      'Ana',
    ]);
  });
});

describe('binarySearch', () => {
  it('encuentra el índice de un elemento existente', () => {
    expect(binarySearch([10, 20, 30, 40, 50], 40, byNumber)).toBe(3);
  });

  it('devuelve -1 si el elemento no está', () => {
    expect(binarySearch([10, 20, 30, 40, 50], 99, byNumber)).toBe(-1);
  });
});