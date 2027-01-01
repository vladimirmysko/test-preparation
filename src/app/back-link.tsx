import Link from "next/link";

export function BackLink() {
  return (
    <Link
      href="/"
      className="relative inline-flex items-center gap-1 rounded-sm text-base text-zinc-600 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 active:text-zinc-950 sm:text-sm dark:text-zinc-400 dark:hover:text-white dark:active:text-white"
    >
      {/* Heroicons Micro "chevron-left". */}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="-ml-1 size-4 fill-current"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.78 4.22a.75.75 0 0 1 0 1.06L7.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L5.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Z"
        />
      </svg>
      Все тесты
      <span
        className="absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2 pointer-fine:hidden"
        aria-hidden="true"
      />
    </Link>
  );
}
