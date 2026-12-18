function SectionTitle({ children, title }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl sm:text-2xl">{title}</h1>
      <div className="flex shrink-0 items-center justify-center gap-2 sm:gap-3">
        {children || ""}
      </div>
    </div>
  );
}

export default SectionTitle;
