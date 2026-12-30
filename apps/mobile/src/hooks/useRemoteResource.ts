import {
  useEffect,
  useState,
} from "react";

type Loader<T> =
  (signal: AbortSignal) => Promise<T>;

interface Snapshot<T> {
  loader: Loader<T>;

  attempt: number;

  data: T | null;

  error: string | null;
}

export function useRemoteResource<T>(
  loader: Loader<T>
) {
  const [attempt, setAttempt] =
    useState(0);

  const [snapshot, setSnapshot] =
    useState<Snapshot<T> | null>(null);

  useEffect(() => {
    let active = true;

    const controller =
      new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    async function load() {
      try {
        const data = await loader(
          controller.signal
        );

        if (active) {
          setSnapshot({
            loader,

            attempt,

            data,

            error: null,
          });
        }
      } catch (error) {
        if (active) {
          setSnapshot({
            loader,

            attempt,

            data: null,

            error:
              controller.signal.aborted
                ? "Request timed out"
                : error instanceof Error
                  ? error.message
                  : "Unable to load data",
          });
        }
      } finally {
        clearTimeout(timeout);
      }
    }

    load();

    return () => {
      active = false;

      clearTimeout(timeout);

      controller.abort();
    };
  }, [loader, attempt]);

  const current =
    snapshot?.loader === loader &&
    snapshot.attempt === attempt
      ? snapshot
      : null;

  return {
    data: current?.data ?? null,

    error: current?.error ?? null,

    loading: current === null,

    retry: () =>
      setAttempt(
        (previous) => previous + 1
      ),
  };
}