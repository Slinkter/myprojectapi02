import { DocumentTextIcon } from "@heroicons/react/24/outline";
import { Card, EmptyState } from "@/shared/ui";
import type { Post } from "../model/postSchema";

interface PostListProps {
  posts: readonly Post[];
  title: string;
  emptyTitle: string;
}

export function PostList({ posts, title, emptyTitle }: PostListProps) {
  if (posts.length === 0) return <EmptyState icon={DocumentTextIcon} title={emptyTitle} />;

  return (
    <section aria-labelledby="posts-title" className="space-y-4">
      <h2 id="posts-title" className="px-2 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Card as="article" className="flex h-full flex-col p-5">
              <h3 className="mb-3 line-clamp-2 font-bold text-slate-900 dark:text-white">{post.title}</h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{post.body}</p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
