import { useAppSelector } from "../store/hooks";
import { selectLoadingCount } from "../store/app/selectors";

export function GlobalLoader() {
  const loadingCount = useAppSelector(selectLoadingCount);

  if (loadingCount <= 0) return null;

  return <div className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-zinc-900" />;
}