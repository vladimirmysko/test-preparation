"use client";

import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";

import { useProgress } from "./progress";

type Variant = { id: string; variant: number; questionCount: number };

type Subject = {
  id: string;
  title: string;
  variants: Variant[];
};

const startLabels = {
  start: "Начать тест",
  resume: "Продолжить тест",
  result: "Посмотреть результат",
};

export function TestForm({ subjects }: { subjects: Subject[] }) {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedTest = selectedSubject.variants[selectedIndex];
  const { answers, score } = useProgress(selectedTest.id);

  let startLabel = startLabels.start;
  if (score !== undefined) {
    startLabel = startLabels.result;
  } else if (Object.keys(answers).length > 0) {
    startLabel = startLabels.resume;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(
      event.currentTarget,
      event.nativeEvent.submitter,
    );
    const showAnswers = formData.get("view") === "answers";
    router.push(`/tests/${selectedTest.id}${showAnswers ? "/answers" : ""}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-xl">
      <fieldset>
        <legend className="text-lg font-semibold sm:text-base">Предмет</legend>
        <div className="mt-3 grid gap-2">
          {subjects.map((subject) => (
            <label
              key={subject.id}
              htmlFor={subject.id}
              className="flex gap-3 rounded-lg border border-zinc-950/10 px-4 py-3 text-base hover:bg-zinc-950/5 active:bg-zinc-950/5 has-checked:border-pink-600 has-checked:bg-pink-600/10 sm:text-sm dark:border-white/10 dark:hover:bg-white/5 dark:active:bg-white/5 dark:has-checked:border-pink-500 dark:has-checked:bg-pink-500/15"
            >
              <span className="flex h-lh shrink-0 items-center">
                <span className="group inline-grid size-5 grid-cols-1 sm:size-4">
                  <input
                    type="radio"
                    id={subject.id}
                    name="subject"
                    value={subject.id}
                    checked={subject.id === selectedSubject.id}
                    onChange={() => {
                      setSelectedSubject(subject);
                      // The new subject can have fewer variants.
                      setSelectedIndex((index) =>
                        Math.min(index, subject.variants.length - 1),
                      );
                    }}
                    className="col-start-1 row-start-1 appearance-none rounded-full border border-zinc-300 bg-white checked:border-pink-600 checked:bg-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:border-zinc-300 disabled:bg-zinc-100 disabled:checked:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:checked:border-pink-500 dark:checked:bg-pink-500 dark:focus-visible:outline-pink-500 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:checked:bg-white/10 forced-colors:appearance-auto"
                  />
                  <span className="pointer-events-none col-start-1 row-start-1 size-[round(down,40%,1px)] self-center justify-self-center rounded-full bg-white group-not-has-checked:opacity-0 group-has-disabled:bg-zinc-400 dark:group-has-disabled:bg-white/25" />
                </span>
              </span>
              <span className="min-w-0 font-medium wrap-anywhere">
                {subject.title}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="text-lg font-semibold sm:text-base">Вариант</legend>
        <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(--spacing(14),1fr))] gap-2 sm:grid-cols-5 sm:gap-3">
          {selectedSubject.variants.map((test, index) => (
            <VariantOption
              key={test.id}
              test={test}
              isSelected={index === selectedIndex}
              onSelect={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex gap-3 max-sm:flex-col">
        <button
          type="submit"
          className="grid justify-items-center rounded-lg bg-pink-600 px-4 py-3 text-base font-medium text-white transition-[scale] duration-150 ease-out-strong hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:bg-pink-700 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm"
        >
          {/* Stacked, so the button is always as wide as its longest label. */}
          {Object.values(startLabels).map((label) => (
            <span
              key={label}
              className={`col-start-1 row-start-1 ${label === startLabel ? "" : "invisible"}`}
            >
              {label}
            </span>
          ))}
        </button>
        <button
          type="submit"
          name="view"
          value="answers"
          className="rounded-lg bg-zinc-950/5 px-4 py-3 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:bg-zinc-950/10 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15 dark:active:bg-white/15"
        >
          Вопросы с ответами
        </button>
      </div>
    </form>
  );
}

function VariantOption({
  test: { id, variant, questionCount },
  isSelected,
  onSelect,
}: {
  test: Variant;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const { answers, score } = useProgress(id);
  const answeredCount = Object.keys(answers).length;
  const isFinished = score !== undefined;

  let status = "";
  if (isFinished) {
    status = `, результат: ${score} из ${questionCount}`;
  } else if (answeredCount > 0) {
    status = `, отвечено: ${answeredCount} из ${questionCount}`;
  }

  return (
    <label className="relative flex h-14 flex-col items-center justify-center rounded-lg border border-zinc-950/10 text-base font-medium tabular-nums hover:bg-zinc-950/5 active:bg-zinc-950/5 has-checked:border-pink-600 has-checked:bg-pink-600/10 has-checked:text-pink-700 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-pink-500 sm:text-sm dark:border-white/10 dark:hover:bg-white/5 dark:active:bg-white/5 dark:has-checked:border-pink-500 dark:has-checked:bg-pink-500/15 dark:has-checked:text-pink-300">
      <input
        type="radio"
        name="variant"
        value={variant}
        checked={isSelected}
        onChange={onSelect}
        aria-label={`Вариант ${variant}${status}`}
        className="absolute inset-0 appearance-none rounded-lg focus:outline-hidden"
      />
      {variant}
      {status && (
        <span
          className={`absolute inset-x-0 bottom-1 text-center text-xs/4 font-normal ${
            isFinished
              ? "text-green-700 dark:text-green-400"
              : "text-zinc-600 dark:text-zinc-400"
          }`}
        >
          {isFinished ? `✓ ${score}` : `${answeredCount}/${questionCount}`}
        </span>
      )}
    </label>
  );
}
