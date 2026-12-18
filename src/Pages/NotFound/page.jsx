export default function NotFound() {
  return (
    <main
      dir="rtl"
      lang="fa"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d0d10] px-5 py-16 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,220,112,0.09),transparent_55%)]"
      />

      <section className="relative w-full max-w-xl rounded-2xl border border-white/[0.08] bg-[#121218]/90 p-8 text-center shadow-2xl shadow-black/30 sm:p-12">
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-400">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8"
          >
            <path
              d="M12 3v10m0 4v.01M4.93 19.07a10 10 0 1 1 14.14 0 10 10 0 0 1-14.14 0Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="mb-2 text-sm font-medium tracking-wide text-emerald-400">
          صفحه پیدا نشد
        </p>
        <h1 className="text-7xl font-black leading-none tracking-tight text-white sm:text-8xl">
          ۴۰۴
        </h1>
        <h2 className="mt-6 text-xl font-bold text-white sm:text-2xl">
          اینجا چیزی برای دیدن نیست!
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-zinc-400 sm:text-base">
          صفحه‌ای که دنبالش می‌گردید پیدا نشد یا ممکن است آدرس آن تغییر کرده
          باشد.
        </p>

        <a
          href={import.meta.env.BASE_URL}
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-[#07130c] transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121218]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
          >
            <path
              d="m10 17-5-5 5-5M5 12h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          بازگشت به صفحه اصلی
        </a>
      </section>
    </main>
  );
}
