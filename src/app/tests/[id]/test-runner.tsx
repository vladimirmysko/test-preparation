"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";

import type { Test } from "@/data/tests";

import { QuestionNavigator } from "./question-navigator";

const primaryButton =
  "rounded-lg bg-pink-600 px-4 py-3 text-base font-medium text-white transition-[scale] duration-150 ease-out-strong hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm";
const secondaryButton =
  "rounded-lg bg-zinc-950/5 px-4 py-3 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 disabled:pointer-events-none disabled:opacity-40 motion-safe:active:scale-97 sm:px-3 sm:py-2 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15";
const smallButton =
  "rounded-lg bg-zinc-950/5 px-3 py-2 text-base font-medium transition-[scale] duration-150 ease-out-strong hover:bg-zinc-950/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 motion-safe:active:scale-97 sm:px-2.5 sm:py-1 sm:text-sm dark:bg-white/10 dark:hover:bg-white/15";
const dialogPanel =
  "m-auto w-[calc(100%-2rem)] overscroll-contain rounded-xl bg-white p-4 text-zinc-950 shadow-xl ring-1 ring-zinc-950/10 backdrop:bg-zinc-950/50 sm:p-6 dark:bg-zinc-900 dark:text-white dark:shadow-none dark:ring-white/10";

// Only the exit fades the backdrop. On mobile this dialog can replace the
// navigator dialog, and fading in would flash the page between them.
const finishDialogMotion =
  "opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-150 ease-out-strong backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-150 backdrop:ease-out-strong open:opacity-100 open:duration-200 open:backdrop:opacity-100 motion-safe:scale-95 motion-safe:open:scale-100 starting:open:opacity-0 motion-safe:starting:open:scale-95";

export function TestRunner({ questions }: { questions: Test["questions"] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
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

  // Focus follows the question, so keyboard and screen reader users land on it.
  function goTo(index: number) {
    navigatorDialogRef.current?.close();
    flushSync(() => setCurrentIndex(index));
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
      setIsFinished(true);
      setCurrentIndex(Math.max(firstMistake, 0));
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
    setAnswers({});
    setIsFinished(false);
    goTo(0);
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
    <>
      <QuestionNavigator
        questions={questions}
        answers={answers}
        currentIndex={currentIndex}
        isFinished={isFinished}
        onSelect={goTo}
      />
      {!isFinished && !isLast && (
        <button
          type="button"
          onClick={requestFinish}
          className={`${smallButton} mt-6`}
        >
          Завершить тест
        </button>
      )}
    </>
  );

  return (
    <>
      {isFinished && (
        <section className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-y border-zinc-950/10 py-6 transition-[opacity,translate] duration-250 ease-out-strong dark:border-white/10 starting:opacity-0 motion-safe:starting:translate-y-2">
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

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center justify-between gap-4">
            <p className="text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
              Вопрос {currentIndex + 1} из {questions.length}
            </p>
            <button
              type="button"
              onClick={openNavigator}
              className={`${smallButton} lg:hidden`}
            >
              Все вопросы
            </button>
          </div>

          <fieldset key={question.id} className="mt-3">
            <legend
              ref={questionRef}
              tabIndex={-1}
              className="max-w-[56ch] scroll-mt-6 text-lg font-medium text-pretty focus:outline-hidden"
            >
              {question.text}
            </legend>
            <div className="mt-5 divide-y divide-zinc-950/10 border-y border-zinc-950/10 dark:divide-white/10 dark:border-white/10">
              {question.options.map((option, index) => {
                const isSelected = answers[question.id] === option.id;
                const isCorrect = option.id === question.correctOptionId;

                return (
                  <label
                    key={option.id}
                    htmlFor={`option-${option.id}`}
                    className="flex gap-3 py-4 text-base sm:text-sm"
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
                          onChange={() =>
                            setAnswers({ ...answers, [question.id]: option.id })
                          }
                          className="col-start-1 row-start-1 appearance-none rounded-full border border-zinc-300 bg-white checked:border-pink-600 checked:bg-pink-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 disabled:border-zinc-300 disabled:bg-zinc-100 disabled:checked:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:checked:border-pink-500 dark:checked:bg-pink-500 dark:focus-visible:outline-pink-500 dark:disabled:border-white/5 dark:disabled:bg-white/10 dark:disabled:checked:bg-white/10 forced-colors:appearance-auto"
                        />
                        <span className="pointer-events-none col-start-1 row-start-1 size-[round(down,40%,1px)] self-center justify-self-center rounded-full bg-white group-not-has-checked:opacity-0 group-has-disabled:bg-zinc-400 dark:group-has-disabled:bg-white/25" />
                      </span>
                    </span>
                    {/* Some options refer to others by number, e.g. «верно 1) и 3)». */}
                    <span className="shrink-0 text-zinc-500 tabular-nums dark:text-zinc-400">
                      {index + 1})
                    </span>
                    <span className="min-w-0">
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

          <div className="mt-8 flex gap-3 max-sm:*:flex-1">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goTo(currentIndex - 1)}
              className={secondaryButton}
            >
              Назад
            </button>
            {!(isFinished && isLast) && (
              <button type="submit" className={primaryButton}>
                {isLast ? "Завершить тест" : "Далее"}
              </button>
            )}
          </div>
        </form>

        <aside className="max-lg:hidden">{navigator}</aside>
      </div>

      <dialog
        ref={navigatorDialogRef}
        aria-label="Все вопросы"
        className={`${dialogPanel} max-w-lg lg:hidden`}
      >
        {navigator}
        <form method="dialog" className="mt-3">
          <button type="submit" className={smallButton}>
            Закрыть
          </button>
        </form>
      </dialog>

      <dialog
        ref={finishDialogRef}
        aria-labelledby="finish-title"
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
          className="mt-6 flex flex-wrap justify-end gap-3 max-sm:*:flex-1"
        >
          <button type="submit" className={secondaryButton}>
            Продолжить
          </button>
          <button type="button" onClick={finish} className={primaryButton}>
            Завершить
          </button>
        </form>
      </dialog>
    </>
  );
}
