import { FaUsers, FaComments } from "react-icons/fa";
import { FaTicketSimple } from "react-icons/fa6";
import { BsBoxSeamFill } from "react-icons/bs";

const summeries = ({
  userLength = 0,
  productLength = 0,
  ticketLength = 0,
  commentLength = 0,
}) => {
  return [
    {
      title: "تعداد کاربران",
      Icon: FaUsers,
      count: userLength,
      them: "red",
    },
    {
      title: "تعداد محصولات",
      Icon: BsBoxSeamFill,
      count: productLength,
      them: "yellow",
    },
    {
      title: "تعداد نظرات",
      Icon: FaComments,
      count: commentLength,
      them: "green",
    },
    {
      title: "تعداد تیکت ها",
      Icon: FaTicketSimple,
      count: ticketLength,
      them: "blue",
    },
  ];
};

const chartData = ({
  userLength = 0,
  productLength = 0,
  ticketLength = 0,
  commentLength = 0,
}) => {
  return [
    {
      name: "کاربران",
      uv: userLength,
    },
    {
      name: "محصولات",
      uv: productLength,
    },
    {
      name: "نظرات",
      uv: commentLength,
    },
    {
      name: "تیکت ها",
      uv: ticketLength,
    },
  ];
};

export { summeries, chartData };

