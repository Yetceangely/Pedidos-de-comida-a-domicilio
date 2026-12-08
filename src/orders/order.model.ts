import { z } from 'zod';

export const ORDER_STATUSES = [
	'pendiente',
	'preparando',
	'en_camino',
	'entregado',
	'cancelado',
] as const;

export const OrderStatusSchema = z.enum(ORDER_STATUSES);
export type OrderStatus = z.infer<typeof OrderStatusSchema>;

export const CreateOrderInput = z.object({
	usuario_id: z.number().int().positive('El usuario_id debe ser un entero positivo'),
	restaurante_id: z.number().int().positive('El restaurante_id debe ser un entero positivo'),
	prioridad: z.number().int().min(1).max(5).default(3),
	total: z.number().nonnegative('El total no puede ser negativo'),
});

export type CreateOrderInput = z.infer<typeof CreateOrderInput>;

export const UpdateOrderInput = z
	.object({
		estado: OrderStatusSchema.optional(),
		prioridad: z.number().int().min(1).max(5).optional(),
	})
	.refine((data) => data.estado !== undefined || data.prioridad !== undefined, {
		message: 'Debes enviar al menos estado o prioridad para actualizar',
	});

export type UpdateOrderInput = z.infer<typeof UpdateOrderInput>;

export type Order = {
	id: number;
	usuarioId: number;
	restauranteId: number;
	estado: OrderStatus;
	prioridad: number;
	total: number;
	creadoEn: string;
};
