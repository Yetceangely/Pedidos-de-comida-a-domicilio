import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number().int().positive(),
  restauranteId: z.number().int().positive(),
  nombre: z.string().min(1),
  descripcion: z.string().optional(),
  precio: z.number().positive(),
  disponible: z.boolean().default(true),
});

export type Product = z.infer<typeof ProductSchema>;
