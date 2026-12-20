import {
    describe,
    it,
    expect,
    beforeEach,
} from 'vitest';
import { LinkedList } from "../../src/shared/structures/linked-list.js";
describe('LinkedList', () => {
    let list: LinkedList<number>;

    beforeEach(() => {
        list = new LinkedList<number>();
    });

    it('debe iniciar vacía', () => {
        expect(list.size).toBe(0);
        expect(list.toArray()).toEqual([]);
    });

    it('debe insertar nodos al final con append', () => {
        list.append(10);
        list.append(20);
        expect(list.size).toBe(2);
        expect(list.toArray()).toEqual([10, 20]);
    });

    it('debe insertar nodos al inicio con prepend', () => {
        list.append(10);
        list.prepend(5);
        expect(list.size).toBe(2);
        expect(list.toArray()).toEqual([5, 10]);
    });

    it('debe eliminar elementos correctamente', () => {
        list.append(1);
        list.append(2);
        list.append(3);

        expect(list.remove(2)).toBe(true);
        expect(list.size).toBe(2);
        expect(list.toArray()).toEqual([1, 3]);
    });

    it('debe retornar false al intentar eliminar un elemento inexistente', () => {
        expect(list.remove(99)).toBe(false);
    });
});