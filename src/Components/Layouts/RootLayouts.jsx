import SideBar from "../../Feature/SideBar/SideBar";
import { Outlet, useMatches } from "react-router";
import NotFound from "../../Pages/NotFound/page";
import TopBar from "../../Feature/TopBar/TopBar";
import { Toaster } from "react-hot-toast";

function RootLayouts() {
  const matches = useMatches();
  let value = matches.some((match) => match.handle?.notFound);

  return (
  <>
    <main className="min-h-dvh w-full overflow-x-clip">
      <TopBar />

      {value ? (
        <NotFound />
      ) : (
        <div className="w-full min-w-0">
          <SideBar />
          <div
            id="content"
            className="min-w-0 px-4 pb-12 pt-32 sm:px-5 md:px-10 lg:mr-[274px] lg:pt-[calc(10vh+2rem)]"
          >
            <Outlet />
          </div>
        </div>
      )}
    </main>
    <Toaster/>
  </>
  );
}

export default RootLayouts;

