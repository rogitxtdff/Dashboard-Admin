import { useEffect, useState } from "react";
import clsx from "clsx";

function Pagenation({ item, setItem, numberOfPage }) {
  const [currentPage, setCurrentPage] = useState(1);

  const pageCount = Math.ceil(item.length / numberOfPage);

  useEffect(() => {
    const startIndex = (currentPage - 1) * numberOfPage;
    const endIndex = startIndex + numberOfPage;
    const currentItems = [...item].reverse().slice(startIndex, endIndex);
   

    setItem(currentItems);
  }, [currentPage , item]);

  return (
    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
      <span>
        نمایش {(currentPage - 1) * numberOfPage + 1} تا{" "}
        {Math.min(currentPage * numberOfPage, item.length)} از {item.length}{" "}
        ایتم
      </span>
      <div className="flex max-w-full flex-wrap gap-2">
        
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className={clsx(
            "rounded border border-[var(--border-light)] px-3 py-2 cursor-pointer hover:bg-gray-50/10 duration-300",
            currentPage === 1 && "cursor-not-allowed! opacity-50",
          )}
        >
          قبلی
        </button>

        {Array.from({ length: pageCount }).map((_, index) => (
          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            className={clsx(
              "rounded border border-[var(--border-light)] px-3 py-2 cursor-pointer hover:bg-gray-50/10 duration-300 flex justify-center items-center",
              currentPage === index + 1 && "bg-green-500 text-white",
            )}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === pageCount}
          onClick={() => setCurrentPage(currentPage + 1)}
          className={clsx(
            "rounded border border-[var(--border-light)] px-3 py-2 cursor-pointer hover:bg-gray-50/10 duration-300",
            currentPage === pageCount && "cursor-not-allowed! opacity-50",
          )}
        >
          بعدی
        </button>

      </div>
    </div>
  );
}

export default Pagenation;

