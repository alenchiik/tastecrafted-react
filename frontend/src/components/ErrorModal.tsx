import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearError } from "../store/app/appSlice";

export function ErrorModal() {
  const dispatch = useAppDispatch();
  const msg = useAppSelector((s) => s.app.errorMessage);

  if (!msg) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-card">
        <div className="text-lg font-extrabold">Ошибка</div>
        <div className="mt-2 whitespace-pre-line text-sm text-zinc-700">{msg}</div>
        <div className="mt-5 flex justify-end">
          <button
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
            onClick={() => dispatch(clearError())}
          >
            Ок
          </button>
        </div>
      </div>
    </div>
  );
}