import { request } from '../shared/http-client.ts';
import type { CreateOrderInput, Order, UpdateOrderInput } from './order.model.ts';

export const orderApi = {
    list: () => request<Order[]>('/orders'),
    create: (input: CreateOrderInput) =>
        request<Order>('/orders', { method: 'POST', body: JSON.stringify(input) }),
    update: (id: number, input: UpdateOrderInput) =>
        request<Order>(`/orders/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
    remove: (id: number) => request<void>(`/orders/${id}`, { method: 'DELETE' }),
};
