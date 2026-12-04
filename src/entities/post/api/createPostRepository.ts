import type { HttpClient, RequestOptions } from "@/shared/api";
import { toPosts } from "../model/toPost";
import type { Post } from "../model/postSchema";

export interface PostRepository {
  getByUserId: (userId: number, options?: RequestOptions) => Promise<Post[]>;
}

export function createPostRepository(http: HttpClient): PostRepository {
  return {
    async getByUserId(userId, options) {
      return toPosts(await http.get(`posts?userId=${userId}`, options));
    },
  };
}
