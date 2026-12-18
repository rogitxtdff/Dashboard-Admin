import clsx from "clsx";

const themeClasses = {
  red: "bg-red-400/10 text-red-400",
  yellow: "bg-yellow-400/10 text-yellow-400",
  blue: "bg-blue-400/10 text-blue-400",
  green: "bg-green-400/10 text-green-400",
};

function SummerieCard({ title, Icon, count, them }) {
  return (
    <article className="flex h-[150px] flex-col justify-center gap-6 rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-7">
      <div className="flex items-center justify-between">
        <h2 className="text-lg text-[var(--text-faint)]">{`${title} :`}</h2>
        <span
          className={clsx(
            "grid h-10 w-10 place-items-center rounded-md",
            themeClasses[them],
          )}
        >
          <Icon className="w-5" />
        </span>
      </div>
      <p className="text-4xl font-bold">{count.toLocaleString('fa-IR')}</p>
    </article>
  );
}

export default SummerieCard;
