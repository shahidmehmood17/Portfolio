"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="pad">
      <h1>This page couldn’t load.</h1>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
