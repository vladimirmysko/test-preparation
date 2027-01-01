import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/app/back-link";
import { tests } from "@/data/tests";

import { Answers } from "./answers";

export function generateStaticParams() {
  return tests.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tests/[id]/answers">): Promise<Metadata> {
  const { id } = await params;
  const test = tests.find((test) => test.id === id);

  return test
    ? {
        title: `Вопросы с ответами: ${test.subject.title}, вариант ${test.variant}`,
      }
    : {};
}

export default function AnswersPage({
  params,
}: PageProps<"/tests/[id]/answers">) {
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <BackLink />
        {/* Keeps `params` out of the prefetched shell, which all tests share. */}
        <Suspense fallback={<AnswersFallback />}>
          <AnswersContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function AnswersContent({
  params,
}: Pick<PageProps<"/tests/[id]/answers">, "params">) {
  const { id } = await params;
  const test = tests.find((test) => test.id === id);

  if (!test) {
    notFound();
  }

  return <Answers test={test} />;
}

function AnswersFallback() {
  return (
    <div role="status">
      <p className="sr-only">Загрузка вопросов…</p>
      <div className="mt-4 h-8 max-w-sm rounded-md bg-zinc-950/5 dark:bg-white/5" />
      <div className="mt-2 h-5 w-48 rounded-md bg-zinc-950/5 dark:bg-white/5" />
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
        <div className="h-96 rounded-lg bg-zinc-950/5 dark:bg-white/5" />
        <div className="h-96 rounded-lg bg-zinc-950/5 max-lg:hidden dark:bg-white/5" />
      </div>
    </div>
  );
}
