import { MdSpaceDashboard } from "react-icons/md";
import { FaTicketSimple } from "react-icons/fa6";
import { BsBoxSeamFill } from "react-icons/bs";
import { FaComments } from "react-icons/fa";
import SubMenu from "./components/SubMenu";
import { HiUsers } from "react-icons/hi";

function SideBar() {
  const sideBarItems = [
    {
      title: "داشبورد",
      icon: MdSpaceDashboard,
      link: "/",
    },
    {
      title: "محصولات",
      icon: BsBoxSeamFill,
      link: "/products",
    },
    {
      title: "کاربران",
      icon: HiUsers,
      link: "/users",
    },
    {
      title: "نظرات",
      icon: FaComments,
      link: "/comments",
    },
    {
      title: "تیکت ها",
      icon: FaTicketSimple,
      link: "/tickets",
    },
  ];
  return (
    <aside className="fixed inset-x-0 top-16 z-10 flex h-12 w-full min-w-0 items-center overflow-x-auto overscroll-x-contain border-b border-[var(--border-light)] bg-[var(--bg-secondary)] px-2 lg:bottom-0 lg:left-auto lg:right-0 lg:top-[10vh] lg:h-[90vh] lg:w-[274px] lg:flex-col lg:items-stretch lg:overflow-x-visible lg:border-b-0 lg:border-l-2">
      <nav className="flex w-max min-w-full items-center gap-1 lg:mt-8 lg:w-full lg:flex-col lg:items-stretch lg:gap-2 lg:px-7">
        <p className="mb-2 hidden text-sm text-[var(--text-faint)] lg:block">
          منو اصلی :
        </p>

        {sideBarItems.map((item) => (
          <SubMenu key={item.link} {...item} />
        ))}
      </nav>
    </aside>
  );
}

export default SideBar;

