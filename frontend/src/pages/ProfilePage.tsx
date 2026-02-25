import { useEffect, useMemo, useState } from "react";
import { Container, Button } from "../ui/ui";
import { useAuth } from "../context/auth";
import { getFavorites, removeFavorite } from "../api/me";
import { updateMe } from "../api/auth";
import type { ItemCard } from "../api/types";

const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

export function ProfilePage() {
  const { me, refreshMe } = useAuth();

  const [favorites, setFavorites] = useState<ItemCard[]>([]);
  const [loadingFav, setLoadingFav] = useState(true);

  const [menuPlan, setMenuPlan] = useState<Record<string, string>>({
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
    setMenuPlan(next);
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

      await refreshMe();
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

  const joined = me?.created_at
    ? new Date(me.created_at).toLocaleDateString()
    : "—";

  return (
    <Container>
      <div className="py-10">
        <div className="text-center text-3xl font-extrabold">
          Личный кабинет
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* карточка пользователя */}
          <div className="rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
            <div className="flex items-center gap-4">
              {me?.avatar_url ? (
                <img
                  src={me.avatar_url}
                  alt="avatar"
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div className="h-14 w-14 rounded-full bg-zinc-200" />
              )}

              <div>
                <div className="font-bold">
                  {me?.name ?? "Пользователь"}
                </div>
                <div className="text-sm text-zinc-600">
                  {me?.email}
                </div>
              </div>
            </div>

            <div className="mt-4 text-sm text-zinc-600">
              Присоединилась: {joined}
            </div>

            <div className="mt-4">
              <Button
                type="button"
                onClick={() => setEditOpen(true)}
              >
                Редактировать профиль
              </Button>
            </div>
          </div>

          {/* сохранённые рецепты */}
          <div className="md:col-span-2 rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="text-lg font-extrabold">
                Сохранённые рецепты
              </div>
              <Button type="button" onClick={quickAddMenu}>
                Посмотреть все
              </Button>
            </div>

            {loadingFav ? (
              <div className="mt-4 text-sm text-zinc-600">
                Загрузка...
              </div>
            ) : favorites.length === 0 ? (
              <div className="mt-4 text-sm text-zinc-600">
                Пока нет избранного.
              </div>
            ) : (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {favorites.slice(0, 4).map((it) => (
                  <div
                    key={it.id}
                    className="rounded-lg bg-zinc-50 p-4"
                  >
                    <div className="font-bold">{it.title}</div>
                    <div className="mt-1 text-sm text-zinc-600">
                      Время: {it.cooking_time_min ?? "—"} мин
                    </div>
                    <button
                      className="mt-3 text-sm font-semibold text-red-600"
                      onClick={() => onRemoveFav(it.id)}
                    >
                      Удалить из избранного
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* планировщик */}
        <div className="mt-6 rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
          <div className="text-lg font-extrabold">
            Планировщик меню
          </div>

          <div className="mt-4 grid gap-2 md:grid-cols-7">
            {days.map((d) => (
              <div
                key={d}
                className="rounded-lg bg-zinc-50 p-3"
              >
                <div className="text-sm font-bold">{d}</div>
                <div className="mt-1 text-xs text-zinc-600">
                  {menuPlan[d]}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <Button type="button" onClick={quickAddMenu}>
              Создать меню
            </Button>
          </div>
        </div>

        {/* статистика */}
        <div className="mt-6 rounded-xl border border-zinc-100 bg-white p-6 shadow-card">
          <div className="text-lg font-extrabold">
            Ваша статистика
          </div>
          <div className="mt-3 text-sm text-zinc-700">
            <div>Сохранено рецептов: {stats.favorites}</div>
            <div>Приготовлено блюд: {stats.cooked}</div>
          </div>
        </div>
      </div>

      {/* модалка */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-card">
            <div className="text-xl font-extrabold">
              Редактировать профиль
            </div>

            <div className="mt-4 grid gap-4">
              <div>
                <div className="mb-2 text-sm font-semibold">
                  Имя
                </div>
                <input
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2"
                  value={editName}
                  onChange={(e) =>
                    setEditName(e.target.value)
                  }
                />
              </div>

              <div>
                <div className="mb-2 text-sm font-semibold">
                  Аватар (URL)
                </div>
                <input
                  className="w-full rounded-lg border border-zinc-200 px-3 py-2"
                  value={editAvatar}
                  onChange={(e) =>
                    setEditAvatar(e.target.value)
                  }
                />
              </div>

              {profileErr && (
                <div className="text-sm font-semibold text-red-600">
                  {profileErr}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-lg bg-zinc-100 px-4 py-2 font-semibold"
                  onClick={() => setEditOpen(false)}
                  disabled={savingProfile}
                >
                  Отмена
                </button>

                <button
                  className="flex-1 rounded-lg bg-zinc-900 px-4 py-2 font-semibold text-white"
                  onClick={onSaveProfile}
                  disabled={savingProfile}
                >
                  {savingProfile
                    ? "Сохранение..."
                    : "Сохранить"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}