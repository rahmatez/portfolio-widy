import { PropsWithChildren, useEffect, useMemo, useState } from "react";
import Loading from "../components/Loading";
import { LoadingContext } from "./loadingContext";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  // The loader is desktop only. The prerendered HTML includes it; CSS hides
  // it on small screens until the client takes over.
  const [skipLoader] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 1024
  );
  const [isLoading, setIsLoading] = useState(!skipLoader);
  const [loading, setLoading] = useState(0);

  useEffect(() => {
    if (!skipLoader) return;
    // Without the loader nothing else starts the intro animations.
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    import("../components/utils/initialFX").then((module) => {
      if (cancelled) return;
      timer = setTimeout(module.initialFX, 100);
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [skipLoader]);

  const value = useMemo(
    () => ({ isLoading, setIsLoading, setLoading }),
    [isLoading]
  );

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
