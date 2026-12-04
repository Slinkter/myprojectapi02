import { PostList, PostListSkeleton } from "@/entities/post";
import { UserProfileCard, UserProfileSkeleton } from "@/entities/user";
import type { UserProfile } from "@/features/user-profile";
import { PROFILE_TEXTS } from "./texts";

const LAYOUT = "grid items-start gap-6 lg:grid-cols-[1fr_1.618fr]";

export function UserProfileView({ profile }: { profile: UserProfile }) {
  return (
    <div className={`${LAYOUT} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      <div className="lg:sticky lg:top-20">
        <UserProfileCard user={profile.user} />
      </div>
      <PostList
        posts={profile.posts}
        title={PROFILE_TEXTS.postsTitle}
        emptyTitle={profile.hasPostsError ? PROFILE_TEXTS.postsError : PROFILE_TEXTS.noPosts}
      />
    </div>
  );
}

export function UserProfileViewSkeleton() {
  return (
    <div role="status" className={LAYOUT}>
      <span className="sr-only">{PROFILE_TEXTS.loading}</span>
      <UserProfileSkeleton />
      <PostListSkeleton />
    </div>
  );
}
