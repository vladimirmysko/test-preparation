import { tests } from "@/data/tests";

import { getSubjects } from "./subjects";
import { TestForm } from "./test-form";

const subjects = getSubjects(tests);

export default function Home() {
  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Выберите тест
        </h1>
        <p className="mt-3 max-w-141 text-base text-pretty text-zinc-600 dark:text-zinc-400">
          Подготовка к экзаменам по стоматологии.
        </p>
        <TestForm subjects={subjects} />
      </div>
    </main>
  );
}
