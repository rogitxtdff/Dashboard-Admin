import SummerieCard from "./components/SummerieCard";
import { summeries } from "../../utility/Home";

function Summerise({ usersCount, productsCount, commentsCount, ticketsCount }) {
  return (
    <section
      className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4"
      aria-label="خلاصه آمار"
    >
      {summeries({
        userLength: usersCount,
        productLength: productsCount,
        commentLength: commentsCount,
        ticketLength: ticketsCount,
      }).map((item) => (
        <SummerieCard key={item.title} {...item} />
      ))}
    </section>
  );
}

export default Summerise;

