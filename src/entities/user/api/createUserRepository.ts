import type { HttpClient, RequestOptions } from "@/shared/api";
import { AppError } from "@/shared/lib";
import { toUser, toUsers } from "../model/toUser";
import type { User } from "../model/userSchema";

export interface UserRepository {
  /** `null` si el usuario no existe. */
  getById: (id: number, options?: RequestOptions) => Promise<User | null>;
  getAll: (options?: RequestOptions) => Promise<User[]>;
}

export function createUserRepository(http: HttpClient): UserRepository {
  return {
    async getById(id, options) {
      let raw: unknown;
      try {
        raw = await http.get(`users/${id}`, options);
      } catch (error) {
        if (error instanceof AppError && error.code === "notFound") return null;
        throw error;
      }
      const user = toUser(raw);
      if (!user) throw new AppError("invalidResponse", `El usuario ${id} no cumple el contrato`);
      return user;
    },
    async getAll(options) {
      return toUsers(await http.get("users", options));
    },
  };
}
