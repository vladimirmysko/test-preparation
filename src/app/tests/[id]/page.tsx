import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/app/back-link";
import { tests } from "@/data/tests";

import { TestRunner } from "./test-runner";

export function generateStaticParams() {
  return tests.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tests/[id]">): Promise<Metadata> {
  const { id } = await params;
  const test = tests.find((test) => test.id === id);

  return test
    ? { title: `${test.subject.title}, вариант ${test.variant}` }
    : {};
}

export default function TestPage({ params }: PageProps<"/tests/[id]">) {
  return (
    <main className="py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <BackLink />
        {/* Keeps `params` out of the prefetched shell, which all tests share. */}
        <Suspense fallback={<TestFallback />}>
          <TestContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function TestContent({
  params,
}: Pick<PageProps<"/tests/[id]">, "params">) {
  const { id } = await params;
  const test = tests.find((test) => test.id === id);

  if (!test) {
    notFound();
  }

  return (
    <>
      <h1 className="mt-4 max-w-[40ch] text-2xl font-semibold tracking-tight text-balance">
        {test.subject.title}
      </h1>
      <p className="mt-1 text-base text-zinc-600 tabular-nums sm:text-sm dark:text-zinc-400">
        Вариант {test.variant}
      </p>
      <TestRunner testId={test.id} questions={test.questions} />
    </>
  );
}

function TestFallback() {
  return (
    <div role="status">
      <p className="sr-only">Загрузка теста…</p>
      <div className="mt-4 h-8 max-w-sm rounded-md bg-zinc-950/5 dark:bg-white/5" />
      <div className="mt-2 h-5 w-24 rounded-md bg-zinc-950/5 dark:bg-white/5" />
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
        <div className="h-96 rounded-lg bg-zinc-950/5 dark:bg-white/5" />
        <div className="h-96 rounded-lg bg-zinc-950/5 max-lg:hidden dark:bg-white/5" />
      </div>
    </div>
  );
}
