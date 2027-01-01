import { BackLink } from "./back-link";

export default function NotFound() {
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <BackLink />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-balance">
          Страница не найдена
        </h1>
        <p className="mt-1 text-base text-pretty text-zinc-600 sm:text-sm dark:text-zinc-400">
          Такого теста нет. Выберите другой в списке.
        </p>
      </div>
    </main>
  );
}
