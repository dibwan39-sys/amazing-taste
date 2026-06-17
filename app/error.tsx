"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error to the browser console / monitoring.
    console.error(error);
  }, [error]);

  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-20 text-center">
      <div>
        <p className="text-6xl">⚠️</p>
        <h1 className="heading-md mt-4 text-ink">حدث خطأ ما · Something went wrong</h1>
        <p className="lead mt-2 text-ink-soft">
          نعتذر عن الخلل. يرجى المحاولة مرة أخرى.
          <br />
          Sorry for the inconvenience. Please try again.
        </p>
        <button onClick={reset} className="btn-primary mt-6">
          إعادة المحاولة · Try again
        </button>
      </div>
    </div>
  );
}
