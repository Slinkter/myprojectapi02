import type { ReactNode } from "react";
import { ThemeToggleButton } from "@/shared/ui";
import { LAYOUT_TEXTS } from "./texts";

const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const MAIN_ID = "main-content";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <a
        href={`#${MAIN_ID}`}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:font-bold focus:text-content"
      >
        {LAYOUT_TEXTS.skipToContent}
      </a>

      <header className="glass sticky top-0 z-50 w-full border-x-0 border-t-0">
        <div className={`${CONTAINER} flex h-16 items-center justify-between`}>
          <nav aria-label={LAYOUT_TEXTS.mainNav}>
            <a href={import.meta.env.BASE_URL} className="inline-flex min-h-11 items-center text-xl font-bold tracking-tight text-content">
              UserApp<span className="text-accent">Pro</span>
            </a>
          </nav>
          <ThemeToggleButton toLightLabel={LAYOUT_TEXTS.toLight} toDarkLabel={LAYOUT_TEXTS.toDark} />
        </div>
      </header>

      <main id={MAIN_ID} tabIndex={-1} className={`${CONTAINER} grow py-10`}>
        {children}
      </main>

      <footer className="w-full border-t border-line py-6">
        <p className={`${CONTAINER} text-center text-sm text-content-muted`}>
          © {new Date().getFullYear()} {LAYOUT_TEXTS.rights}
        </p>
      </footer>
    </div>
  );
}
