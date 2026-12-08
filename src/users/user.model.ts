import { z } from 'zod';

export const UserRoleSchema = z.enum(['cliente', 'repartidor', 'admin']);

export const UserSchema = z.object({
  id: z.number().int().positive(),
  nombre: z.string().min(1),
  email: z.string().email(),
  rol: UserRoleSchema,
  direccion: z.string().optional(),
});

export type User = z.infer<typeof UserSchema>;
