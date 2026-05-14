export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="surface-card flex min-h-40 items-center justify-center p-8 text-sm text-muted">
      {label}
    </div>
  );
}
