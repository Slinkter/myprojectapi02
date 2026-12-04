import { z } from "zod";

/** Contrato de la respuesta de la API (DTO). */
export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.string(),
  phone: z.string().or(z.number().transform(String)),
  website: z.string(),
  company: z.object({
    name: z.string(),
    catchPhrase: z.string().optional(),
  }),
  address: z.object({
    street: z.string(),
    suite: z.string().optional(),
    city: z.string(),
    zipcode: z.string(),
  }),
});

/** Modelo de dominio: igual que el DTO pero sin opcionales. */
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string };
  address: { street: string; suite: string; city: string; zipcode: string };
}
