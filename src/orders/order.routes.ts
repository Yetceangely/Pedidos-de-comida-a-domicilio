import { Router } from 'express';
import { z } from 'zod';
import { CreateOrderInput, UpdateOrderInput } from './order.model.ts';
import type { OrderRepository } from './order.repository.ts';

const IdParam = z.coerce.number().int().positive();

function isForeignKeyError(error: unknown): boolean {
    return (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        (error as { code?: string }).code === '23503'
    );
}

export function createOrderRouter(repository: OrderRepository): Router {
    const router = Router();

    router.get('/', async (_req, res, next) => {
        try {
            const orders = await repository.list();
            res.json(orders);
        } catch (error) {
            next(error);
        }
    });

    router.post('/', async (req, res, next) => {
        try {
            const input = CreateOrderInput.parse(req.body);
            const created = await repository.create(input);
            res.status(201).json(created);
        } catch (error) {
            if (isForeignKeyError(error)) {
                res.status(400).json({ error: 'Usuario o restaurante inexistente' });
                return;
            }
            next(error);
        }
    });

    router.patch('/:id', async (req, res, next) => {
        try {
            const id = IdParam.parse(req.params.id);
            const input = UpdateOrderInput.parse(req.body);
            const updated = await repository.update(id, input);
            if (!updated) {
                res.status(404).json({ error: 'Pedido no encontrado' });
                return;
            }
            res.json(updated);
        } catch (error) {
            next(error);
        }
    });

    router.delete('/:id', async (req, res, next) => {
        try {
            const id = IdParam.parse(req.params.id);
            const deleted = await repository.remove(id);
            if (!deleted) {
                res.status(404).json({ error: 'Pedido no encontrado' });
                return;
            }
            res.status(204).end();
        } catch (error) {
            next(error);
        }
    });

    return router;
}
