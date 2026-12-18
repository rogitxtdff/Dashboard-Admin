import { createBrowserRouter } from "react-router";

import RootLayouts from "../Components/Layouts/RootLayouts";

import Home from "../Pages/Home/page";
import Users from "../Pages/Users/page";
import Tickets from "../Pages/Tickets/page";
import TicketDetails from "../Pages/Tickets/TicketDetails";
import Products from "../Pages/Products/page";
import Comments from "../Pages/Comments/page";
import NotFound from "../Pages/NotFound/page";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayouts />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "users",
          element: <Users />,
        },
        {
          path: "tickets",
          element: <Tickets />,
        },
        {
          path: "tickets/:ticketId",
          element: <TicketDetails />,
        },
        {
          path: "products",
          element: <Products />,
        },
        {
          path: "comments",
          element: <Comments />,
        },
        {
          path: "*",
          element: <NotFound />,
          handle: { notFound: true },
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

export default router;
