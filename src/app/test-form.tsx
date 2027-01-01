"use client";

import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";

type Subject = {
  id: string;
  title: string;
  variants: { id: string; variant: number }[];
};

export function TestForm({ subjects }: { subjects: Subject[] }) {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(
      event.currentTarget,
      event.nativeEvent.submitter,
    );
    const variant = Number(formData.get("variant"));
    const test = selectedSubject.variants.find(
      (test) => test.variant === variant,
    );

    if (test) {
      const showAnswers = formData.get("view") === "answers";
      router.push(`/tests/${test.id}${showAnswers ? "/answers" : ""}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-xl">
      <fieldset>
        <legend className="text-lg font-semibold sm:text-base">Предмет</legend>
        <div className="mt-3 divide-y divide-zinc-950/10 border-y border-zinc-950/10 dark:divide-white/10 dark:border-white/10">
          {subjects.map((subject) => (
            <label
              key={subject.id}
              htmlFor={subject.id}
              className="flex gap-3 py-4 text-base sm:text-sm"
            >
              <span className="flex h-lh shrink-0 items-center">
                <span className="group inline-grid size-5 grid-cols-1 sm:size-4">
                  <input
                    type="radio"
                    id={subject.id}
                    name="subject"
                    value={subject.id}
                    checked={subject.id === selectedSubject.id}
                    onChange={() => setSelectedSubject(subject)}
                    className="col-start-1 row-start-1 appearance-none rounded-full border border-zinc-300 bg-white checked:border-pink-600 checked:bg-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:border-zinc-300 disabled:bg-zinc-100 disabled:checked:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:checked:border-pink-500 dark:checked:bg-pink-500 dark:focus-visible:outline-pink-500 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:checked:bg-white/10 forced-colors:appearance-auto"
                  />
                  <span className="pointer-events-none col-start-1 row-start-1 size-[round(down,40%,1px)] self-center justify-self-center rounded-full bg-white group-not-has-checked:opacity-0 group-has-disabled:bg-zinc-400 dark:group-has-disabled:bg-white/25" />
                </span>
              </span>
              <span className="min-w-0 font-medium">{subject.title}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="text-lg font-semibold sm:text-base">Вариант</legend>
        <div className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
          {selectedSubject.variants.map(({ variant }, index) => (
            <label
              key={variant}
              className="relative flex h-12 items-center justify-center rounded-lg border border-zinc-950/10 text-base font-medium tabular-nums hover:bg-zinc-950/5 has-checked:border-pink-600 has-checked:bg-pink-600/10 has-checked:text-pink-700 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-pink-500 sm:text-sm dark:border-white/10 dark:hover:bg-white/5 dark:has-checked:border-pink-500 dark:has-checked:bg-pink-500/15 dark:has-checked:text-pink-300"
            >
              <input
                type="radio"
                name="variant"
                value={variant}
                defaultChecked={index === 0}
                required
                aria-label={`Вариант ${variant}`}
                className="absolute inset-0 appearance-none rounded-lg focus:outline-hidden"
              />
              {variant}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex gap-3 max-sm:flex-col">
        <button
          type="submit"
          className="rounded-lg bg-pink-600 px-4 py-3 text-base font-medium text-white transition-[scale] duration-150 ease-out-strong hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm"
        >
          Начать тест
        </button>
        <button
          type="submit"
          name="view"
          value="answers"
          className="rounded-lg bg-zinc-950/5 px-4 py-3 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15"
        >
          Вопросы с ответами
        </button>
      </div>
    </form>
  );
}
