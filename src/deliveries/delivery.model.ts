import { z } from 'zod';

export const DeliveryStatusSchema = z.enum(['asignado', 'en_camino', 'entregado', 'fallido']);

export const DeliverySchema = z.object({
  id: z.number().int().positive(),
  pedidoId: z.number().int().positive(),
  repartidorId: z.number().int().positive(),
  estadoEnvio: DeliveryStatusSchema,
  actualizadoEn: z.string(),
});

export type Delivery = z.infer<typeof DeliverySchema>;
