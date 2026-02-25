import { Container, Button } from "../ui/ui";

const values = [
  {
    title: "Проверенные рецепты",
    text: "Каждый рецепт проходит тест: понятные шаги, точные пропорции и реальный результат.",
  },
  {
    title: "Удобный поиск",
    text: "Фильтры по времени, кухне и ингредиентам — чтобы быстро найти то, что хочется именно сейчас.",
  },
  {
    title: "Сохранения и планирование",
    text: "Добавляй в избранное и собирай меню на неделю — без хаоса и «что приготовить?» каждый день.",
  },
];

const team = [
  {
    name: "Вероника",
    role: "Основатель",
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Роман",
    role: "Шеф и куратор рецептов",
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Женя",
    role: "Дизайн и SMM",
    img: "https://images.unsplash.com/photo-1524503033411-c9566986fc8f?auto=format&fit=crop&w=200&q=80",
  },
];

export function AboutPage() {
  return (
    <Container>
      <div className="py-12">
        {/* HERO */}
        <div className="rounded-2xl border border-zinc-100 bg-white p-8 shadow-card md:p-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-4xl font-extrabold leading-tight">
                Вкусно. Просто. По-домашнему.
              </div>
              <div className="mt-4 text-base text-zinc-600">
                <span className="font-semibold text-zinc-800">TasteCrafted</span> — это место,
                где кулинария становится удовольствием. Мы собираем рецепты, которые реально
                получаются, и помогаем превратить готовку в привычку, а не в стресс.
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button type="button" onClick={() => (window.location.href = "/recipes")}>
                  Перейти к рецептам
                </Button>
                <button
                  className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
                  onClick={() => (window.location.href = "/profile")}
                >
                  Личный кабинет
                </button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="text-2xl font-extrabold">2025</div>
                  <div className="mt-1 text-xs text-zinc-600">год запуска</div>
                </div>
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="text-2xl font-extrabold">100%</div>
                  <div className="mt-1 text-xs text-zinc-600">понятные шаги</div>
                </div>
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="text-2xl font-extrabold">1</div>
                  <div className="mt-1 text-xs text-zinc-600">место для идей</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-2 rounded-2xl bg-zinc-50" />
              <div className="relative overflow-hidden rounded-2xl border border-zinc-100 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=1200&q=80"
                  alt="Cooking"
                  className="h-64 w-full object-cover md:h-80"
                />
              </div>
              <div className="mt-4 text-xs text-zinc-500">
                Подборки, шаги, ингредиенты — всё, чтобы готовить без сюрпризов.
              </div>
            </div>
          </div>
        </div>

        {/* VALUES */}
        <div className="mt-10">
          <div className="text-2xl font-extrabold">Наша миссия</div>
          <div className="mt-2 max-w-3xl text-sm text-zinc-600">
            Делать домашнюю кухню доступной: меньше сложности, больше удовольствия и уверенности
            в результате.
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-card">
                <div className="text-lg font-extrabold">{v.title}</div>
                <div className="mt-2 text-sm text-zinc-600">{v.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM */}
        <div className="mt-12">
          <div className="text-2xl font-extrabold">Наша команда</div>
          <div className="mt-2 text-sm text-zinc-600">
            Люди, которые делают TasteCrafted тёплым, удобным и вкусным.
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {team.map((p) => (
              <div key={p.name} className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-card">
                <div className="flex items-center gap-4">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-extrabold">{p.name}</div>
                    <div className="text-sm text-zinc-600">{p.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl border border-zinc-100 bg-white p-8 shadow-card">
          <div className="text-xl font-extrabold">Есть идеи или хочешь предложить рецепт?</div>
          <div className="mt-2 text-sm text-zinc-600">
            Напиши нам — мы всегда рады фидбеку и новым вкусным находкам.
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              type="button"
              onClick={() => (window.location.href = "mailto:tastecrafted@support.com?subject=TasteCrafted%20—%20идея")}
            >
              Связаться с нами
            </Button>
            <button
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
              onClick={() => (window.location.href = "/")}
            >
              На главную
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}