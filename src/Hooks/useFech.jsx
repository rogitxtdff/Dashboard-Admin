import { BASE_API_URL } from "./../utility/api";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function useFetch(title) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  function refetch() {
    setRefreshKey((previous) => previous + 1);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      for (let attempt = 1; attempt <= 4; attempt++) {
        try {
          setLoading(true);
          setError(null);

          const res = await fetch(`${BASE_API_URL}/${title}`, {
            signal: controller.signal,
          });

          if (!res.ok) {
            throw new Error(`Request failed with status ${res.status}`);
          }

          const products = await res.json();
          setData(products);
          setLoading(false);

          return;
        } catch (err) {
          if (err.name === "AbortError") return;

          if (attempt === 4) {
            setError(err);
            alert("تمام");

            setLoading(false);
            toast.error(`${err.name}: ${err.message}`, {
              position: "top-center",
              duration: 4000,
              style: {
                background: "#13131a",
                color: "#fff",
                border: "1px solid #2a2a32",
                borderRadius: "50px",
              },
            });
            return;
          }

          const backoffTime = 2 ** (attempt - 1) * 1000;
          await new Promise((resolve) => setTimeout(resolve, backoffTime));
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [title, refreshKey]);

  return { data, setData, loading, error, refetch };
}

export default useFetch;

