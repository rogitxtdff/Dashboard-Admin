import TableHeadeCell from "../../Components/common/Table/elements/TableHeadeCell";
import TableBody from "../../Components/common/Table/elements/TableBody";
import TableHead from "../../Components/common/Table/elements/TableHead";
import TableCell from "../../Components/common/Table/elements/TableCell";
import TableRow from "../../Components/common/Table/elements/TableRow";
import SectionTitle from "../../Components/common/SectionTitle";
import Table from "../../Components/common/Table/Table";
import { tickets } from "../../utility/tickets";
import { Link } from "react-router";
import { useState } from "react";

function Tickets() {
  const [ticketsData, setTicketsData] = useState([]);

  const getStatusStyle = (status) => {
    if (status === tickets[0].status) {
      return "border-green-400/40 bg-green-400/10 text-green-400";
    }

    if (status === tickets[1].status) {
      return "border-yellow-400/40 bg-yellow-400/10 text-yellow-400";
    }

    return "border-red-400/40 bg-red-400/10 text-red-300";
  };

  return (
    <div dir="rtl">
      <SectionTitle title="تیکت‌ها" />

      <Table
        header={{ title: `مدیریت تیکت‌ها (${tickets.length})`, Button: null }}
        pagenation={{ item: tickets, setItem: setTicketsData, numberOfPage: 8 }}
      >
        <TableHead>
          <TableHeadeCell>شناسه</TableHeadeCell>
          <TableHeadeCell>موضوع</TableHeadeCell>
          <TableHeadeCell>ارسال‌کننده</TableHeadeCell>
          <TableHeadeCell>وضعیت</TableHeadeCell>
          <TableHeadeCell>آخرین به‌روزرسانی</TableHeadeCell>
          <TableHeadeCell>جزئیات</TableHeadeCell>
        </TableHead>
        <TableBody>
          {ticketsData.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell>{ticket.number}</TableCell>
              <TableCell>{ticket.subject}</TableCell>
              <TableCell>{ticket.senderName}</TableCell>
              <TableCell>
                <span
                  className={`inline-block rounded-md border px-2 py-1 ${getStatusStyle(ticket.status)}`}
                >
                  {ticket.status}
                </span>
              </TableCell>
              <TableCell>{ticket.updatedAt}</TableCell>
              <TableCell>
                <Link
                  to={`/tickets/${ticket.id}`}
                  className="text-blue-400 hover:text-blue-300"
                >
                  مشاهده ←
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default Tickets;

