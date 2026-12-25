import { ApiError } from "@/api/client";
import { useCallback, useEffect, useState } from "react";

type QueryState<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
};

export function useAdminQuery<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  deps: unknown[],
) {
  const [state, setState] = useState<QueryState<T>>({
    data: null,
    error: null,
    isLoading: true,
  });
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => {
    setReloadKey((value) => value + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, isLoading: true, error: null }));

    loader(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setState({ data, error: null, isLoading: false });
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof DOMException && error.name === "AbortError") return;
        const message =
          error instanceof ApiError
            ? error.detail
            : "Something went wrong while loading this data.";
        setState({ data: null, error: message, isLoading: false });
      });

    return () => controller.abort();
  }, [...deps, reloadKey]);

  return { ...state, reload };
}
