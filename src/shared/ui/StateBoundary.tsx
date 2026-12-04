import type { ReactNode } from "react";
import type { ResourceStatus } from "../lib/createAsyncResource";

interface StateBoundaryProps {
  status: ResourceStatus;
  loading: ReactNode;
  failed: ReactNode;
  notFound: ReactNode;
  children: ReactNode;
}

/** Elige qué mostrar según el estado de un recurso asíncrono. */
export function StateBoundary({ status, loading, failed, notFound, children }: StateBoundaryProps) {
  const content: Record<ResourceStatus, ReactNode> = {
    idle: null,
    loading,
    failed,
    notFound,
    succeeded: children,
  };
  return <>{content[status]}</>;
}
