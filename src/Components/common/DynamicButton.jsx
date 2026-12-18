import { NavLink } from "react-router";
import clsx from "clsx";

function DynamicButton({ title, link, style = null }) {
  return (
    <NavLink
      to={link}
      className={clsx(
        style ||
          "rounded-md border border-[var(--border-light)] px-4 py-3 text-sm hover:bg-[#ffffff10]",
      )}
    >
      {title}
    </NavLink>
  );
}

export default DynamicButton;
