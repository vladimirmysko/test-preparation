import Link from "next/link";

import type { Test } from "@/data/tests";

export function Answers({ test }: { test: Test }) {
  return (
    <>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="max-w-158 text-2xl font-semibold tracking-tight text-balance wrap-anywhere">
            {test.subject.title}
          </h1>
          <p className="mt-1 text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
            Вариант {test.variant}, вопросы с ответами
          </p>
        </div>
        <Link
          href={`/tests/${test.id}`}
          className="rounded-lg bg-pink-600 px-4 py-3 text-center text-base font-medium text-white transition-[scale] duration-150 ease-out-strong hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:bg-pink-700 motion-safe:active:scale-97 max-sm:w-full sm:px-3 sm:py-2 sm:text-sm"
        >
          Начать тест
        </Link>
      </div>

      <details className="mt-6 border-y border-zinc-950/10 lg:hidden dark:border-white/10">
        <summary className="py-3 text-base font-medium hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:text-zinc-600 sm:text-sm dark:hover:text-zinc-300 dark:active:text-zinc-300">
          Перейти к вопросу
        </summary>
        <div className="pb-4">
          <QuestionLinks questions={test.questions} />
        </div>
      </details>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
        <ol
          role="list"
          className="divide-y divide-zinc-950/10 dark:divide-white/10"
        >
          {test.questions.map((question, index) => (
            <li
              key={question.id}
              id={`question-${question.id}`}
              className="scroll-mt-2 py-8 first:pt-0 last:pb-0"
            >
              <Question question={question} number={index + 1} />
            </li>
          ))}
        </ol>

        <aside className="sticky top-9 -m-1 max-h-[calc(100dvh---spacing(18))] self-start overflow-y-auto p-1 max-lg:hidden">
          <h2 className="text-sm font-semibold">Вопросы</h2>
          <div className="mt-3">
            <QuestionLinks questions={test.questions} />
          </div>
        </aside>
      </div>
    </>
  );
}

function Question({
  question,
  number,
}: {
  question: Test["questions"][number];
  number: number;
}) {
  return (
    <>
      <p className="text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
        Вопрос {number}
      </p>
      <h2 className="mt-1 max-w-162 text-lg font-medium text-pretty wrap-anywhere sm:max-w-144 sm:text-base">
        {question.text}
      </h2>
      <ol role="list" className="-mx-3 mt-3">
        {question.options.map((option, index) => {
          const isCorrect = option.id === question.correctOptionId;

          return (
            <li
              key={option.id}
              className={`flex gap-3 rounded-lg px-3 py-2 text-base sm:text-sm ${
                isCorrect
                  ? "bg-green-600/10 font-medium text-green-800 dark:bg-green-500/15 dark:text-green-300"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {/* Some options refer to others by number, e.g. «верно 1) и 3)». */}
              <span className="shrink-0 tabular-nums">{index + 1})</span>
              <span className="min-w-0 flex-1 wrap-anywhere">
                {option.text}
                {isCorrect && (
                  <span className="sr-only"> (правильный ответ)</span>
                )}
              </span>
              {isCorrect && <CheckIcon />}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function QuestionLinks({ questions }: { questions: Test["questions"] }) {
  return (
    <nav aria-label="Вопросы">
      <ol
        role="list"
        className="grid grid-cols-6 gap-1 sm:grid-cols-8 lg:grid-cols-10"
      >
        {questions.map(({ id }, index) => (
          <li key={id} className="text-base lg:text-xs">
            <a
              href={`#question-${id}`}
              aria-label={`Вопрос ${index + 1}`}
              className="flex h-12 items-center justify-center rounded-md font-medium text-zinc-600 tabular-nums hover:bg-zinc-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:bg-zinc-950/5 lg:h-7 dark:text-zinc-400 dark:hover:bg-white/5 dark:active:bg-white/5"
            >
              {index + 1}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Heroicons Micro "check".
function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-lh w-4 shrink-0 fill-green-700 dark:fill-green-400"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
      />
    </svg>
  );
}
