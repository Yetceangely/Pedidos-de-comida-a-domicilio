import { describe, it, expect, beforeEach } from 'vitest';
import { Queue } from '../../src/shared/structures/queue';

describe('Queue', () => {
    let queue: Queue<number>;

    beforeEach(() => {
        queue = new Queue<number>();
    });

    it('debe iniciar vacía', () => {
        expect(queue.isEmpty()).toBe(true);
        expect(queue.size).toBe(0);
    });

    it('debe encolar y consultar', () => {
        queue.enqueue(10);
        queue.enqueue(20);
        expect(queue.size).toBe(2);
        expect(queue.peek()).toBe(10);
    });

    it('debe desencolar en orden FIFO', () => {
        queue.enqueue(10);
        queue.enqueue(20);
        expect(queue.dequeue()).toBe(10);
        expect(queue.size).toBe(1);
        expect(queue.peek()).toBe(20);
    });
});