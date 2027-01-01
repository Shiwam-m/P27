export function LoadingBlock({ label = "Loading", testid }) {
  return (
    <div data-testid={testid} className="flex flex-col gap-4" aria-busy="true" aria-live="polite">
      {[0, 1].map((i) => (
        <div key={i} className="border border-border bg-secondary p-6 sm:p-7">
          <div className="h-2.5 w-24 animate-pulse bg-tertiary" />
          <div className="mt-4 h-6 w-1/2 animate-pulse bg-tertiary" />
          <div className="mt-4 h-3 w-3/4 animate-pulse bg-tertiary" />
        </div>
      ))}
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}…</span>
    </div>
  );
}

export function ErrorBlock({ message, onRetry, testid }) {
  return (
    <div data-testid={testid} role="alert" className="border border-accent/45 bg-accent-subtle/40 p-6 sm:p-7">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">Error</p>
      <p className="mt-2.5 text-sm text-text-secondary">{message}</p>
      <button
        data-testid={`${testid}-retry`}
        onClick={onRetry}
        className="mt-5 border border-border bg-background px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        Try again
      </button>
    </div>
  );
}

export function EmptyBlock({ message, testid }) {
  return (
    <div data-testid={testid} className="border border-border bg-secondary p-6 sm:p-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{message}</p>
    </div>
  );
}
