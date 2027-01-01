import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { tests, type Test } from "@/data/tests";
import {
  hugeTests,
  singleTests,
  worstCaseTests,
} from "@/data/tests/worst-case";

import { getSubjects } from "../subjects";
import { TestForm } from "../test-form";
import { Answers } from "../tests/[id]/answers/answers";
import { TestRunner } from "../tests/[id]/test-runner";

export const metadata: Metadata = { title: "Break UI" };

const datasets: Record<string, { label: string; tests: Test[] }> = {
  demo: { label: "Demo data", tests },
  worst: { label: "Worst case", tests: worstCaseTests },
  one: { label: "One", tests: singleTests },
  huge: { label: "1,000", tests: hugeTests },
};

const views: Record<string, string> = {
  home: "Home",
  test: "Test",
  answers: "Answers",
};

// Renders the real screens with data that is hard on the layout.
// Development only.
export default function BreakUiPage({ searchParams }: PageProps<"/break-ui">) {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <Suspense>
      <BreakUi searchParams={searchParams} />
    </Suspense>
  );
}

async function BreakUi({
  searchParams,
}: Pick<PageProps<"/break-ui">, "searchParams">) {
  const params = await searchParams;
  const data = String(params.data ?? "demo");
  const view = String(params.view ?? "home");
  const dataset = datasets[data] ?? datasets.demo;
  const [test] = dataset.tests;

  return (
    <>
      <main className="py-6 sm:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {view === "home" && (
            <TestForm key={data} subjects={getSubjects(dataset.tests)} />
          )}
          {view === "test" && (
            <TestRunner
              key={test.id}
              testId={test.id}
              questions={test.questions}
            />
          )}
          {view === "answers" && <Answers test={test} />}
        </div>
      </main>
      <div className="fixed bottom-20 left-1/2 flex w-max -translate-x-1/2 flex-col items-center gap-1 font-[system-ui] text-xs text-black sm:bottom-4">
        <Segments
          options={Object.entries(views).map(([id, label]) => ({
            label,
            href: `?data=${data}&view=${id}`,
            isActive: id === view,
          }))}
        />
        <Segments
          options={Object.entries(datasets).map(([id, { label }]) => ({
            label,
            href: `?data=${id}&view=${view}`,
            isActive: id === data,
          }))}
        />
      </div>
    </>
  );
}

// Plain links, so that every switch starts from a fresh page.
function Segments({
  options,
}: {
  options: { label: string; href: string; isActive: boolean }[];
}) {
  return (
    <div className="flex rounded-md bg-neutral-300 p-0.5">
      {options.map(({ label, href, isActive }) => (
        <a
          key={label}
          href={href}
          aria-current={isActive ? "true" : undefined}
          className="rounded-sm px-2 py-1 aria-[current=true]:bg-white"
        >
          {label}
        </a>
      ))}
    </div>
  );
}
