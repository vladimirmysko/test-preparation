import type { Test } from "@/data/tests";

const statuses = {
  unanswered: {
    label: "без ответа",
    className:
      "text-zinc-600 hover:bg-zinc-950/5 active:bg-zinc-950/5 dark:text-zinc-400 dark:hover:bg-white/5 dark:active:bg-white/5",
  },
  answered: {
    label: "есть ответ",
    className:
      "bg-pink-600/10 text-pink-700 hover:bg-pink-600/20 active:bg-pink-600/20 dark:bg-pink-500/15 dark:text-pink-300 dark:hover:bg-pink-500/25 dark:active:bg-pink-500/25",
  },
  correct: {
    label: "верно",
    className:
      "bg-green-600/10 text-green-800 hover:bg-green-600/20 active:bg-green-600/20 dark:bg-green-500/15 dark:text-green-300 dark:hover:bg-green-500/25 dark:active:bg-green-500/25",
  },
  // Underlined, so mistakes don't stand out by color alone.
  incorrect: {
    label: "неверно",
    className:
      "bg-red-600/10 text-red-700 underline underline-offset-2 hover:bg-red-600/20 active:bg-red-600/20 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25 dark:active:bg-red-500/25",
  },
};

export function QuestionNavigator({
  questions,
  answers,
  currentIndex,
  isFinished,
  onSelect,
}: {
  questions: Test["questions"];
  answers: Record<number, string>;
  currentIndex: number;
  isFinished: boolean;
  onSelect: (index: number) => void;
}) {
  function getStatus({ id, correctOptionId }: Test["questions"][number]) {
    if (!answers[id]) return statuses.unanswered;
    if (!isFinished) return statuses.answered;
    return answers[id] === correctOptionId
      ? statuses.correct
      : statuses.incorrect;
  }

  const answeredCount = questions.filter(({ id }) => answers[id]).length;

  return (
    <nav aria-label="Вопросы">
      <div className="flex items-baseline justify-between gap-4 text-base sm:text-sm">
        <h2 className="font-semibold">Вопросы</h2>
        <p className="text-zinc-600 tabular-nums dark:text-zinc-400">
          Отвечено: {answeredCount} из {questions.length}
        </p>
      </div>
      <ol
        role="list"
        className="mt-3 grid grid-cols-6 gap-1 sm:grid-cols-8 lg:grid-cols-10"
      >
        {questions.map((question, index) => {
          const status = getStatus(question);

          return (
            <li key={question.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-label={`Вопрос ${index + 1}, ${status.label}`}
                aria-current={index === currentIndex ? "step" : undefined}
                className={`h-12 w-full rounded-md text-base font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 aria-[current=step]:inset-ring-2 aria-[current=step]:inset-ring-current lg:h-7 lg:text-xs ${status.className}`}
              >
                {index + 1}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
