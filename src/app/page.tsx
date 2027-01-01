import { tests } from "@/data/tests";

import { TestForm } from "./test-form";

// Only what the form needs, so the questions stay out of the client payload.
const subjects = [
  ...new Map(tests.map(({ subject }) => [subject.id, subject])).values(),
].map((subject) => ({
  ...subject,
  variants: tests
    .filter((test) => test.subject.id === subject.id)
    .map(({ id, variant, questions }) => ({
      id,
      variant,
      questionCount: questions.length,
    })),
}));

export default function Home() {
  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Выберите тест
        </h1>
        <p className="mt-3 max-w-[56ch] text-base text-pretty text-zinc-600 dark:text-zinc-400">
          Подготовка к экзаменам по стоматологии.
        </p>
        <TestForm subjects={subjects} />
      </div>
    </main>
  );
}
