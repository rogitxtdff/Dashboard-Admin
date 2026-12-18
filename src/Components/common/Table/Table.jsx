import Pagenation from "./elements/Pagenation";
import SectionTitle from "../SectionTitle";

function Table({
  header,
  children,
  pagenation = { item: null, setItem: null, numberOfPage: null },
}) {
  const { title, Button } = header;
  
  return (
    <section className="mt-10 overflow-hidden rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-5 md:p-8">
      <SectionTitle title={title}>{Button || ""}</SectionTitle>
      <div className="overflow-x-auto mt-5">
        {" "}
        <table className="w-full min-w-[700px] text-right text-sm">
          {children}
        </table>
      </div>

      <Pagenation {...pagenation} />
    </section>
  );
}

export default Table;

