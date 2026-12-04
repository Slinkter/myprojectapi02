import { DocumentTextIcon } from "@heroicons/react/24/outline";
import { Card, EmptyState, Heading, Text } from "@/shared/ui";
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
      <Heading level={2} id="posts-title" className="px-2">
        {title}
      </Heading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Card as="article" className="flex h-full flex-col p-5">
              <Heading level={3} size="md" className="mb-3 line-clamp-2">{post.title}</Heading>
              <Text tone="muted" size="sm">{post.body}</Text>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
