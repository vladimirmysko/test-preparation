import type { Test } from "@/data/tests";

// Only what the form needs, so the questions stay out of the client payload.
export function getSubjects(tests: Test[]) {
  return [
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
}
