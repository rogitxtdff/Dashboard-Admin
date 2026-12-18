import SearchInput from "./components/SearchInput";
import { BiSolidLeaf } from "react-icons/bi";
import Profile from "./components/Profile";
import { Link } from "react-router";

function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-16 min-h-16 items-center justify-between gap-2 border-b border-(--border-light) bg-(--bg-primary) px-3 text-(--text-primary) sm:px-5 md:px-10 lg:h-[10vh]">
      <Link to="/" className="flex shrink-0 items-center gap-2 text-base sm:gap-3 sm:text-xl">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-green-400/80 text-2xl sm:h-10 sm:w-10">
          <BiSolidLeaf className="w-5" />
        </span>
        <span>پنل سبز</span>
      </Link>

      <SearchInput />

      <Profile />
    </header>
  );
}

export default TopBar;

