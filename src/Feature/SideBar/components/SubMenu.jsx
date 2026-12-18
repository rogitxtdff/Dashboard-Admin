import { NavLink } from "react-router";
import clsx from "clsx";

function SubMenu({ title, link, icon }) {
  return (
    <NavLink
      to={link}
      end={link === "/"}
      className={({ isActive }) =>
        clsx(
          "flex h-[50px] shrink-0 items-center gap-3 rounded-md px-3 text-[var(--text-muted)] hover:bg-[#ffffff10]",
          isActive && "bg-[#1a2e22] text-green-400",
        )
      }
    >
      {icon()}
      <span>{title}</span>
    </NavLink>
  );
}

export default SubMenu;

