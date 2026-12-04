import { userSchema, type User } from "./userSchema";

const UNKNOWN = "Unknown";
const NOT_AVAILABLE = "N/A";

/** Valida y convierte un dato externo en `User`; `null` si no cumple el contrato. */
export function toUser(raw: unknown): User | null {
  const result = userSchema.safeParse(raw);
  if (!result.success) return null;

  const { company, address, ...data } = result.data;
  return {
    id: data.id,
    name: data.name || UNKNOWN,
    username: data.username || UNKNOWN,
    email: data.email || UNKNOWN,
    phone: data.phone || UNKNOWN,
    website: data.website || UNKNOWN,
    company: {
      name: company.name || UNKNOWN,
      catchPhrase: company.catchPhrase || UNKNOWN,
    },
    address: {
      street: address.street || UNKNOWN,
      suite: address.suite || NOT_AVAILABLE,
      city: address.city || UNKNOWN,
      zipcode: address.zipcode || UNKNOWN,
    },
  };
}

/** Convierte una lista y descarta los elementos inválidos. */
export function toUsers(raw: unknown): User[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(toUser).filter((user): user is User => user !== null);
}
