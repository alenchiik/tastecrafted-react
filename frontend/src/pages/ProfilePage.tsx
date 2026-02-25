import { useEffect, useMemo, useState } from "react";
import { Container, Button } from "../ui/ui";

import { getFavorites, removeFavorite } from "../api/me";
import { updateMe } from "../api/auth";
import type { ItemCard } from "../api/types";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectMe } from "../store/user/selectors";
import { refreshMeThunk } from "../store/user/userSlice";

const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

export function ProfilePage() {
  const dispatch = useAppDispatch();
  const me = useAppSelector(selectMe);

  const [favorites, setFavorites] = useState<ItemCard[]>([]);
  const [loadingFav, setLoadingFav] = useState(true);

  const [menuPlan, setMenuPlan] = useState<Record<(typeof days)[number], string>>({
    Пн: "—",
    Вт: "—",
    Ср: "—",
    Чт: "—",
    Пт: "—",
    Сб: "—",
    Вс: "—",
  });

  // ===== редактирование профиля =====
  const [isEditOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAvatar, setEditAvatar] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileErr, setProfileErr] = useState<string | null>(null);

  useEffect(() => {
    if (me) {
      setEditName(me.name ?? "");
      setEditAvatar(me.avatar_url ?? "");
    }
  }, [me]);

  useEffect(() => {
    (async () => {
      setLoadingFav(true);
      try {
        const data = await getFavorites();
        setFavorites(data);
      } finally {
        setLoadingFav(false);
      }
    })();
  }, []);

  const stats = useMemo(
    () => ({
      favorites: favorites.length,
      cooked: 0,
    }),
    [favorites]
  );

  async function onRemoveFav(id: number) {
    await removeFavorite(id);
    setFavorites((prev) => prev.filter((x) => x.id !== id));
  }

  function quickAddMenu() {
    const names = favorites.map((f) => f.title);
    const next: Record<string, string> = { ...menuPlan };
    days.forEach((d, idx) => {
      next[d] = names[idx] ?? "—";
    });
    setMenuPlan(next as any);
  }

  async function onSaveProfile() {
    if (!me) return;

    setSavingProfile(true);
    setProfileErr(null);

    try {
      await updateMe({
        name: editName.trim(),
        avatar_url: editAvatar.trim() || null,
      });

      await dispatch(refreshMeThunk()).unwrap();
      setEditOpen(false);
    } catch (e: any) {
      const detail = e?.response?.data?.detail;
      setProfileErr(
        typeof detail === "string"
          ? detail
          : Array.isArray(detail) && detail.length
          ? detail[0]?.msg ?? "Не удалось сохранить"
          : "Не удалось сохранить"
      );
    } finally {
      setSavingProfile(false);
    }
  }

  const joined = me?.created_at ? new Date(me.created_at).toLocaleDateString() : "—";

  return (
    <Container>
      <h1 className="text-3xl font-black">Личный кабинет</h1>

      {/* карточка пользователя */}
      <div className="mt-6 rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          {me?.avatar_url ? (
            <img
              src={me.avatar_url}
              alt="avatar"
              className="h-16 w-16 rounded-2xl object-cover"
            />
          ) : (
            <div className="h-16 w-16 rounded-2xl bg-zinc-200" />
          )}

          <div>
            <div className="text-xl font-extrabold">{me?.name ?? "Пользователь"}</div>
            <div className="text-sm text-zinc-600">{me?.email}</div>
            <div className="mt-1 text-sm text-zinc-600">Присоединилась: {joined}</div>
          </div>

          <div className="ml-auto">
            <Button onClick={() => setEditOpen(true)}>Редактировать профиль</Button>
          </div>
        </div>
      </div>

      {/* сохранённые рецепты */}
      <div className="mt-10">
        <h2 className="text-2xl font-extrabold">Сохранённые рецепты</h2>

        {loadingFav ? (
          <div className="py-6 text-zinc-600">Загрузка...</div>
        ) : favorites.length === 0 ? (
          <div className="py-6 text-zinc-600">Пока нет избранного.</div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.slice(0, 4).map((it) => (
              <div key={it.id} className="rounded-2xl border bg-white p-4">
                <div className="font-bold">{it.title}</div>
                <div className="mt-1 text-sm text-zinc-600">
                  Время: {it.cooking_time_min ?? "—"} мин
                </div>
                <button
                  className="mt-3 rounded-xl border px-3 py-2 text-sm font-semibold"
                  onClick={() => void onRemoveFav(it.id)}
                >
                  Удалить из избранного
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* планировщик */}
      <div className="mt-10 rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">Планировщик меню</h2>
          <Button onClick={quickAddMenu}>Создать меню</Button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {days.map((d) => (
            <div key={d} className="rounded-2xl border p-3">
              <div className="text-sm font-bold">{d}</div>
              <div className="mt-2 text-sm text-zinc-700">{menuPlan[d]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* статистика */}
      <div className="mt-10 rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-extrabold">Ваша статистика</h2>
        <div className="mt-3 text-zinc-700">Сохранено рецептов: {stats.favorites}</div>
        <div className="mt-1 text-zinc-700">Приготовлено блюд: {stats.cooked}</div>
      </div>

      {/* модалка редактирования */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="text-xl font-extrabold">Редактировать профиль</h3>

            <div className="mt-4">
              <div className="text-sm font-semibold">Имя</div>
              <input
                className="mt-1 w-full rounded-xl border px-3 py-2"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="mt-4">
              <div className="text-sm font-semibold">Аватар (URL)</div>
              <input
                className="mt-1 w-full rounded-xl border px-3 py-2"
                value={editAvatar}
                onChange={(e) => setEditAvatar(e.target.value)}
              />
            </div>

            {profileErr && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {profileErr}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <Button onClick={() => setEditOpen(false)} disabled={savingProfile}>
                Отмена
              </Button>
              <Button onClick={() => void onSaveProfile()} disabled={savingProfile}>
                {savingProfile ? "Сохранение..." : "Сохранить"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}