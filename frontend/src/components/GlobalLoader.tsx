import { useAppSelector } from "../store/hooks";

export function GlobalLoader() {
  const loadingCount = useAppSelector((s) => s.app.loadingCount);
  if (loadingCount <= 0) return null;

  return (
    <div className="fixed left-0 top-0 z-50 w-full">
      <div className="h-1 w-full animate-pulse bg-amber-500" />
    </div>
  );
}