import type { Post, PostRepository } from "@/entities/post";
import { findUserIdByUsername, isNumericId, type User, type UserRepository } from "@/entities/user";
import type { LoaderContext } from "@/shared/lib";

/** Lo que este caso de uso necesita del exterior; lo aporta `app/`. */
export interface UserProfileDependencies {
  userRepository: UserRepository;
  postRepository: PostRepository;
}

export interface UserProfile {
  user: User;
  posts: Post[];
  /** El perfil se muestra aunque fallen las publicaciones. */
  hasPostsError: boolean;
}

/** Resuelve un ID o nombre de usuario y reúne perfil y publicaciones. */
export async function loadProfile(
  query: string,
  { extra, signal }: LoaderContext<UserProfileDependencies>,
): Promise<UserProfile | null> {
  const term = query.trim();
  if (!term) return null;

  const { userRepository, postRepository } = extra;
  const userId = isNumericId(term)
    ? Number(term)
    : findUserIdByUsername(term, await userRepository.getAll({ signal }));
  if (userId === null) return null;

  let hasPostsError = false;
  const [user, posts] = await Promise.all([
    userRepository.getById(userId, { signal }),
    postRepository.getByUserId(userId, { signal }).catch((error: unknown) => {
      if (signal.aborted) throw error;
      hasPostsError = true;
      return [];
    }),
  ]);

  return user ? { user, posts, hasPostsError } : null;
}
