import { SearchForm } from "@/features/user-search";
import { useUserProfile } from "@/features/user-profile";
import { ErrorState, Heading, NotFoundState, StateBoundary, Text } from "@/shared/ui";
import { UserProfileView, UserProfileViewSkeleton } from "@/widgets/user-profile-view";
import { ERROR_MESSAGES, PAGE_TEXTS } from "./texts";

const INITIAL_QUERY = "1";

export function UserSearchPage() {
  const { query, status, profile, error, search, retry } = useUserProfile(INITIAL_QUERY);

  return (
    <>
      <div className="mb-10 text-center">
        <Heading level={1} size="display" className="mb-3">
          {PAGE_TEXTS.title}
        </Heading>
        <Text tone="muted" size="lg" className="mx-auto max-w-2xl">{PAGE_TEXTS.subtitle}</Text>
      </div>

      <SearchForm onSearch={search} isLoading={status === "loading"} initialValue={INITIAL_QUERY} />

      <StateBoundary
        status={status}
        loading={<UserProfileViewSkeleton />}
        failed={
          <ErrorState
            title={PAGE_TEXTS.errorTitle}
            message={ERROR_MESSAGES[error?.code ?? "unknown"]}
            retryLabel={PAGE_TEXTS.retry}
            onRetry={retry}
          />
        }
        notFound={
          <NotFoundState title={PAGE_TEXTS.notFoundTitle}>
            <p>
              {PAGE_TEXTS.notFoundIntro} <strong className="break-words">&quot;{query}&quot;</strong>.
            </p>
            <p className="text-sm">{PAGE_TEXTS.notFoundHint}</p>
          </NotFoundState>
        }
      >
        {profile && <UserProfileView profile={profile} />}
      </StateBoundary>
    </>
  );
}
