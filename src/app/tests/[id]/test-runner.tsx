"use client";

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { flushSync } from "react-dom";

import { saveProgress, useIsHydrated, useProgress } from "@/app/progress";
import type { Test } from "@/data/tests";

import { QuestionNavigator } from "./question-navigator";
import { TestSkeleton } from "./test-skeleton";

const primaryButton =
  "rounded-lg bg-pink-600 px-4 py-3 text-base font-medium text-white transition-[scale] duration-150 ease-out-strong hover:bg-pink-700 active:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 disabled:pointer-events-none disabled:opacity-40 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm";
const secondaryButton =
  "rounded-lg bg-zinc-950/5 px-4 py-3 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 active:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 disabled:pointer-events-none disabled:opacity-40 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15 dark:active:bg-white/15";
const smallButton =
  "rounded-lg bg-zinc-950/5 px-3 py-2 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 active:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 motion-safe:active:scale-97 sm:px-2.5 sm:py-1 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15 dark:active:bg-white/15";
const dialogPanel =
  "m-auto w-[calc(100%-2rem)] overscroll-contain rounded-xl bg-white p-4 text-zinc-950 shadow-xl ring-1 ring-zinc-950/10 backdrop:bg-zinc-950/50 sm:p-6 dark:bg-zinc-900 dark:text-white dark:shadow-none dark:ring-white/10";

// Only the exit fades the backdrop. On mobile this dialog can replace the
// navigator dialog, and fading in would flash the page between them.
const finishDialogMotion =
  "opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-150 ease-out-strong backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-150 backdrop:ease-out-strong open:opacity-100 open:duration-200 open:backdrop:opacity-100 motion-safe:scale-95 motion-safe:open:scale-100 starting:open:opacity-0 motion-safe:starting:open:scale-95";

// Closes instantly, since picking a question closes this dialog.
const navigatorDialogMotion =
  "duration-200 ease-out-strong open:transition-[opacity,scale] open:backdrop:transition-opacity open:backdrop:duration-200 open:backdrop:ease-out-strong starting:open:opacity-0 starting:open:backdrop:opacity-0 motion-safe:starting:open:scale-95";

const optionStatuses = {
  active:
    "border-zinc-950/10 dark:border-white/10 hover:bg-zinc-950/5 active:bg-zinc-950/5 has-checked:border-pink-600 has-checked:bg-pink-600/10 dark:hover:bg-white/5 dark:active:bg-white/5 dark:has-checked:border-pink-500 dark:has-checked:bg-pink-500/15",
  neutral: "border-zinc-950/10 dark:border-white/10",
  correct:
    "border-green-600/40 bg-green-600/10 dark:border-green-500/40 dark:bg-green-500/15",
  incorrect:
    "border-red-600/40 bg-red-600/10 dark:border-red-500/40 dark:bg-red-500/15",
};

export function TestRunner({
  testId,
  questions,
}: {
  testId: string;
  questions: Test["questions"];
}) {
  const progress = useProgress(testId);
  const isHydrated = useIsHydrated();
  // The result animates in when the test ends, not each time it is reopened.
  const [hasJustFinished, setHasJustFinished] = useState(false);
  const { answers } = progress;
  // The saved index can be out of range if the test has changed since.
  const currentIndex = Math.min(progress.currentIndex, questions.length - 1);
  const isFinished = progress.score !== undefined;
  const questionRef = useRef<HTMLLegendElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const navigatorDialogRef = useRef<HTMLDialogElement>(null);
  const finishDialogRef = useRef<HTMLDialogElement>(null);

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const unansweredCount = questions.filter(({ id }) => !answers[id]).length;
  const correctCount = questions.filter(
    ({ id, correctOptionId }) => answers[id] === correctOptionId,
  ).length;
  const isMistake = ({ id, correctOptionId }: Test["questions"][number]) =>
    Boolean(answers[id]) && answers[id] !== correctOptionId;
  const hasMistakes = questions.some(isMistake);
  const nextMistakeIndex = questions.findIndex(
    (question, index) => index > currentIndex && isMistake(question),
  );

  function selectOption(optionId: string) {
    saveProgress(testId, {
      ...progress,
      answers: { ...answers, [question.id]: optionId },
    });
  }

  // Number keys choose an option and focus it, so Enter then submits the form.
  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (
      isFinished ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      document.querySelector("dialog[open]")
    ) {
      return;
    }

    const option = question.options[Number(event.key) - 1];
    if (option) {
      selectOption(option.id);
      document.getElementById(`option-${option.id}`)?.focus();
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus follows the question, so keyboard and screen reader users land on it.
  function goTo(index: number) {
    navigatorDialogRef.current?.close();
    flushSync(() => saveProgress(testId, { ...progress, currentIndex: index }));
    questionRef.current?.focus();
  }

  function openNavigator() {
    const dialog = navigatorDialogRef.current;
    dialog?.showModal();
    // Opens the long list at the current question.
    dialog?.querySelector<HTMLElement>("[aria-current]")?.focus();
  }

  function finish() {
    finishDialogRef.current?.close();
    const firstMistake = questions.findIndex(
      ({ id, correctOptionId }) => answers[id] !== correctOptionId,
    );
    flushSync(() => {
      setHasJustFinished(true);
      saveProgress(testId, {
        answers,
        currentIndex: Math.max(firstMistake, 0),
        score: correctCount,
      });
    });
    resultRef.current?.focus();
  }

  function requestFinish() {
    navigatorDialogRef.current?.close();
    if (unansweredCount > 0) {
      finishDialogRef.current?.showModal();
    } else {
      finish();
    }
  }

  function restart() {
    flushSync(() => saveProgress(testId, { answers: {}, currentIndex: 0 }));
    questionRef.current?.focus();
  }

  function goToUnanswered() {
    finishDialogRef.current?.close();
    goTo(questions.findIndex(({ id }) => !answers[id]));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isLast) {
      goTo(currentIndex + 1);
    } else {
      requestFinish();
    }
  }

  const navigator = (
    <QuestionNavigator
      questions={questions}
      answers={answers}
      currentIndex={currentIndex}
      isFinished={isFinished}
      onSelect={goTo}
    />
  );
  const finishButton = !isFinished && !isLast && (
    <button type="button" onClick={requestFinish} className={smallButton}>
      Завершить тест
    </button>
  );

  return (
    <>
      {isFinished && (
        <section
          className={`mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-y border-zinc-950/10 py-6 dark:border-white/10 ${
            hasJustFinished
              ? "transition-[opacity,translate] duration-250 ease-out-strong starting:opacity-0 motion-safe:starting:translate-y-2"
              : ""
          }`}
        >
          <div>
            <h2
              ref={resultRef}
              tabIndex={-1}
              className="text-lg font-semibold focus:outline-hidden sm:text-base"
            >
              Результат
            </h2>
            <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
              {correctCount} из {questions.length}
            </p>
            <p className="mt-1 text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
              Ошибок: {questions.length - correctCount - unansweredCount}. Без
              ответа: {unansweredCount}.
            </p>
          </div>
          <button type="button" onClick={restart} className={smallButton}>
            Пройти ещё раз
          </button>
        </section>
      )}

      {/* See `SavedProgressScript`. */}
      {!isHydrated && (
        <div className="hidden in-data-saved-progress:block">
          <TestSkeleton />
        </div>
      )}

      <div
        className={`mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)] ${
          isHydrated ? "" : "in-data-saved-progress:hidden"
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="max-sm:pb-[calc(--spacing(20)+env(safe-area-inset-bottom))]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
              Вопрос {currentIndex + 1} из {questions.length}
            </p>
            <button
              type="button"
              onClick={openNavigator}
              className={`${smallButton} shrink-0 lg:hidden`}
            >
              Все вопросы
            </button>
          </div>

          {/* On larger screens, the question list shows the progress. */}
          {!isFinished && (
            <div
              role="progressbar"
              aria-label="Отвечено вопросов"
              aria-valuenow={questions.length - unansweredCount}
              aria-valuemax={questions.length}
              className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-950/10 lg:hidden dark:bg-white/10"
            >
              <div
                className="h-full rounded-full bg-pink-600 dark:bg-pink-500"
                style={{
                  width: `${100 - (unansweredCount / questions.length) * 100}%`,
                }}
              />
            </div>
          )}

          {/* On larger screens, most questions fit the minimum height, so the
              buttons below stay under the pointer. */}
          <fieldset key={question.id} className="mt-4 sm:min-h-100">
            <legend
              ref={questionRef}
              tabIndex={-1}
              className="max-w-162 scroll-mt-6 text-lg font-medium text-pretty wrap-anywhere focus:outline-hidden"
            >
              {question.text}
            </legend>
            <div className="mt-5 grid gap-2">
              {question.options.map((option, index) => {
                const isSelected = answers[question.id] === option.id;
                const isCorrect = option.id === question.correctOptionId;
                let status = optionStatuses.neutral;
                if (!isFinished) {
                  status = optionStatuses.active;
                } else if (isCorrect) {
                  status = optionStatuses.correct;
                } else if (isSelected) {
                  status = optionStatuses.incorrect;
                }

                return (
                  <label
                    key={option.id}
                    htmlFor={`option-${option.id}`}
                    className={`flex gap-3 rounded-lg border px-4 py-3 text-base sm:text-sm ${status}`}
                  >
                    <span className="flex h-lh shrink-0 items-center">
                      <span className="group inline-grid size-5 grid-cols-1 sm:size-4">
                        <input
                          type="radio"
                          id={`option-${option.id}`}
                          name="answer"
                          value={option.id}
                          checked={isSelected}
                          disabled={isFinished}
                          onChange={() => selectOption(option.id)}
                          className="col-start-1 row-start-1 appearance-none rounded-full border border-zinc-300 bg-white checked:border-pink-600 checked:bg-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:border-zinc-300 disabled:bg-zinc-100 disabled:checked:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:checked:border-pink-500 dark:checked:bg-pink-500 dark:focus-visible:outline-pink-500 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:checked:bg-white/10 forced-colors:appearance-auto"
                        />
                        <span className="pointer-events-none col-start-1 row-start-1 size-[round(down,40%,1px)] self-center justify-self-center rounded-full bg-white group-not-has-checked:opacity-0 group-has-disabled:bg-zinc-400 dark:group-has-disabled:bg-white/25" />
                      </span>
                    </span>
                    {/* Some options refer to others by number, e.g. «верно 1) и 3)». */}
                    <span className="shrink-0 text-zinc-500 tabular-nums dark:text-zinc-400">
                      {index + 1})
                    </span>
                    <span className="min-w-0 wrap-anywhere">
                      {option.text}
                      {isFinished && isCorrect && (
                        <span className="block font-medium text-green-700 dark:text-green-400">
                          {isSelected ? "Ваш ответ, верно" : "Правильный ответ"}
                        </span>
                      )}
                      {isFinished && isSelected && !isCorrect && (
                        <span className="block font-medium text-red-700 dark:text-red-400">
                          Ваш ответ, неверно
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {isFinished && !answers[question.id] && (
            <p className="mt-4 text-base text-zinc-600 sm:text-sm dark:text-zinc-400">
              Вы не ответили на этот вопрос.
            </p>
          )}

          {/* Fixed on phones, so the buttons don't move with the question length. */}
          <div className="mt-8 flex items-center gap-3 whitespace-nowrap max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:border-t max-sm:border-zinc-950/10 max-sm:bg-white max-sm:px-4 max-sm:pt-3 max-sm:pb-[max(--spacing(3),env(safe-area-inset-bottom))] max-sm:*:flex-auto max-sm:*:px-2 dark:max-sm:border-white/10 dark:max-sm:bg-zinc-950">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goTo(currentIndex - 1)}
              className={secondaryButton}
            >
              Назад
            </button>
            <button
              type="submit"
              disabled={isFinished && isLast}
              className={
                isFinished && hasMistakes ? secondaryButton : primaryButton
              }
            >
              {isLast && !isFinished ? "Завершить тест" : "Далее"}
            </button>
            {isFinished && hasMistakes && (
              <button
                type="button"
                disabled={nextMistakeIndex === -1}
                onClick={() => goTo(nextMistakeIndex)}
                className={primaryButton}
              >
                К ошибке
              </button>
            )}
            {!isFinished && (
              <p className="ml-auto text-sm text-zinc-500 max-lg:hidden dark:text-zinc-400 pointer-coarse:hidden">
                1–{question.options.length} — выбрать ответ, Enter — далее
              </p>
            )}
          </div>
        </form>

        {/* The padding keeps focus outlines from being cut off. */}
        <aside className="sticky top-9 -m-1 max-h-[calc(100dvh---spacing(18))] self-start overflow-y-auto p-1 max-lg:hidden">
          {navigator}
          {finishButton && <div className="mt-6">{finishButton}</div>}
        </aside>
      </div>

      <dialog
        ref={navigatorDialogRef}
        aria-label="Все вопросы"
        closedby="any"
        className={`${dialogPanel} ${navigatorDialogMotion} max-w-lg lg:hidden`}
      >
        {navigator}
        {/* Stays in view, since the list is taller than a phone screen. */}
        <form
          method="dialog"
          className="sticky -bottom-4 -mx-4 mt-4 -mb-4 flex justify-between gap-3 border-t border-zinc-950/10 bg-white px-4 py-3 sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:px-6 dark:border-white/10 dark:bg-zinc-900"
        >
          <button type="submit" className={smallButton}>
            Закрыть
          </button>
          {finishButton}
        </form>
      </dialog>

      <dialog
        ref={finishDialogRef}
        aria-labelledby="finish-title"
        closedby="any"
        className={`${dialogPanel} ${finishDialogMotion} max-w-sm`}
      >
        <h2
          id="finish-title"
          className="text-lg font-semibold text-balance sm:text-base"
        >
          Завершить тест?
        </h2>
        <p className="mt-2 text-base text-pretty text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
          Вопросов без ответа: {unansweredCount}. Они не принесут баллов.
        </p>
        <form
          method="dialog"
          className="mt-6 flex flex-wrap justify-end gap-3 max-sm:*:flex-auto"
        >
          <button
            type="button"
            onClick={goToUnanswered}
            className={secondaryButton}
          >
            К пропущенным
          </button>
          <button type="button" onClick={finish} className={primaryButton}>
            Завершить
          </button>
        </form>
      </dialog>
    </>
  );
}
