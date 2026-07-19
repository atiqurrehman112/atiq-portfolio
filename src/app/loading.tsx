export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div className="relative">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-white/10 border-t-accent" />
        <div className="absolute inset-0 animate-pulse rounded-full bg-accent/10 blur-xl" />
      </div>
    </div>
  );
}
