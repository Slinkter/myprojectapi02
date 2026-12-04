import { UserSearchPage } from "@/pages/user-search";
import { ErrorBoundary, ErrorState } from "@/shared/ui";
import { AppLayout } from "@/widgets/app-layout";
import { APP_TEXTS } from "./texts";

export function App() {
  return (
    <AppLayout>
      <ErrorBoundary
        fallback={(reset) => (
          <ErrorState
            title={APP_TEXTS.crashTitle}
            message={APP_TEXTS.crashMessage}
            retryLabel={APP_TEXTS.crashRetry}
            onRetry={reset}
          />
        )}
      >
        <UserSearchPage />
      </ErrorBoundary>
    </AppLayout>
  );
}
