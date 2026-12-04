import { createPostRepository } from "@/entities/post";
import { createUserRepository } from "@/entities/user";
import type { UserProfileDependencies } from "@/features/user-profile";
import { createHttpClient, type HttpClient } from "@/shared/api";
import { env } from "./config/env";

/** Composition root: el único lugar que conoce las implementaciones concretas. */
export function createDependencies(
  http: HttpClient = createHttpClient({ baseUrl: env.apiBaseUrl }),
): UserProfileDependencies {
  return {
    userRepository: createUserRepository(http),
    postRepository: createPostRepository(http),
  };
}
