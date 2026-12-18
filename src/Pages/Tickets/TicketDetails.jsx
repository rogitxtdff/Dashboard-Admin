import { tickets } from "../../utility/tickets";
import { Link, useParams } from "react-router";
import { useState } from "react";
import publicAsset from "../../utility/publicAsset";

function TicketDetails() {
  const { ticketId } = useParams();
  const initialTicket = tickets.find((item) => item.id === ticketId);
  const [ticket, setTicket] = useState(initialTicket);
  const [reply, setReply] = useState("");

  if (!ticket) {
    return (
      <section dir="rtl" className="mt-5 rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-5 md:p-8">
        <h1 className="text-xl">تیکت پیدا نشد</h1>
        <Link to="/tickets" className="mt-4 inline-block text-blue-400 hover:text-blue-300">
          بازگشت به تیکت‌ها
        </Link>
      </section>
    );
  }

  const sendReply = (event) => {
    event.preventDefault();

    const messageText = reply.trim();
    if (!messageText) return;

    const newMessage = {
      id: `message-${Date.now()}`,
      senderName: "پشتیبانی پنل سبز",
      senderRole: "support",
      senderAvatar: publicAsset("images/profile-avatar.jpg"),
      text: messageText,
      sentAt: "همین الان",
    };

    setTicket((currentTicket) => ({
      ...currentTicket,
      status: tickets[0].status,
      messages: [...currentTicket.messages, newMessage],
    }));
    setReply("");
  };

  return (
    <section dir="rtl" className="mt-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl">جزئیات تیکت</h1>
        <Link to="/tickets" className="text-sm text-[var(--text-muted)] hover:text-white">
          ← بازگشت به تیکت‌ها
        </Link>
      </div>

      <div className="rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-4 sm:p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-light)] pb-5">
          <div>
            <p className="mb-2 text-sm text-[var(--text-muted)]">تیکت {ticket.number}</p>
            <h2 className="text-lg font-semibold">{ticket.subject}</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">فرستنده: {ticket.senderName}</p>
          </div>
          <span className="rounded-md border border-green-400/40 bg-green-400/10 px-3 py-1.5 text-sm text-green-400">
            {ticket.status}
          </span>
        </div>

        <div className="my-6 flex flex-col gap-5">
          {ticket.messages.map((message) => {
            const isSupport = message.senderRole === "support";

            return (
              <article
                key={message.id}
                className={`flex items-start gap-3 ${isSupport ? "flex-row-reverse" : ""}`}
              >
                <img
                  src={message.senderAvatar || ticket.senderAvatar}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />
                <div
                  className={`min-w-0 flex-1 rounded-md border p-4 ${
                    isSupport
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-[var(--border-light)] bg-transparent"
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <strong>{message.senderName}</strong>
                    <span className="text-xs text-[var(--text-muted)]">{message.sentAt}</span>
                  </div>
                  <p className="whitespace-pre-wrap break-words leading-7">{message.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <form onSubmit={sendReply} className="border-t border-[var(--border-light)] pt-5">
          <label htmlFor="ticket-reply" className="mb-2 block text-sm text-[var(--text-muted)]">
            پاسخ شما
          </label>
          <textarea
            id="ticket-reply"
            value={reply}
            onChange={(event) => setReply(event.target.value)}
            placeholder="پاسخ خود را بنویسید..."
            rows={4}
            className="w-full resize-y rounded-md border border-[var(--border-light)] bg-transparent p-3 leading-7 outline-none focus:border-green-500"
          />
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={!reply.trim()}
              className="rounded-md bg-green-500 px-5 py-2 text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              ارسال پاسخ
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default TicketDetails;

