import { z } from 'zod';

export const RestaurantSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string().min(1),
  categoria: z.string().min(1),
  direccion: z.string().min(1),
  calificacion: z.number().min(0).max(5).default(5),
  activo: z.boolean().default(true),
});

export type Restaurant = z.infer<typeof RestaurantSchema>;
