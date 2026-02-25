import { useAppDispatch, useAppSelector } from "../store/hooks";
import { clearError } from "../store/app/appSlice";
import { selectErrorMessage } from "../store/app/selectors";

export function ErrorModal() {
  const dispatch = useAppDispatch();
  const msg = useAppSelector(selectErrorMessage);

  if (!msg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg">
        <div className="text-xl font-extrabold">Ошибка</div>
        <div className="mt-3 text-zinc-700">{msg}</div>

        <button
          className="mt-6 w-full rounded-xl bg-zinc-900 px-4 py-2 font-semibold text-white"
          onClick={() => dispatch(clearError())}
        >
          Ок
        </button>
      </div>
    </div>
  );
}