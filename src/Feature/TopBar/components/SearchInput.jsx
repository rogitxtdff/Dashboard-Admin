function SearchInput() {
  return (
    <label className="hidden h-10 w-[350px] items-center gap-2 rounded-lg border border-(--border-light) bg-(--bg-input) px-3 text-(--text-faint) md:flex">
            <span>⌕</span>
            <input
              className="w-full bg-transparent text-right text-sm text-(--text-muted) outline-none placeholder:text-(--text-faint)"
              placeholder="جستجو کنید ..."
            />
            <kbd className="rounded border border-(--border-light) bg-(--bg-hover) px-1.5 py-0.5 text-[10px]">
              K
            </kbd>
            <kbd className="rounded border border-(--border-light) bg-(--bg-hover) px-1.5 py-0.5 text-[10px]">
              ⌘
            </kbd>
          </label>
  )
}

export default SearchInput
