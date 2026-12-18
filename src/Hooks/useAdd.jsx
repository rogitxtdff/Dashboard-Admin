import { BASE_API_URL } from "../utility/api";
import toast from "react-hot-toast";
import { useState } from "react";

function useAdd(T) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateItem = (item) => {
    if (T == "users") {
      return {
        firstname: "",
        lastname: "",
        username: "",
        email: "",
        age: "",
        city: "",
      };
    } else {
      return {
        title: item.title,
        price: Number(item.price),
        isPublished: item.isPublished,
        description: item.description,
        entity: Number(item.entity),
      };
    }
  };

  async function addItem(event,reLoade) {
    setLoading(true);
    setError(null);

    const item = generateItem(event);

    try {
      const res = await fetch(`${BASE_API_URL}/${T}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      toast.success(
        `${T=='users'?item.firstname+" "+item.lastname:item.title} با موفقیت اضافه شد`,
        {
          position: "top-center",
          duration: 4000,
          style: {
            background: "#13131a",
            color: "#fff",
            border: "1px solid #2a2a32",
            borderRadius: "50px",
          },
        },
      );
      const responseText = await res.text();
      reLoade()
      return responseText ? JSON.parse(responseText) : null;
    } catch (err) {
      setError(err);
      toast.error(
        `افزودن ${T=='users'?`کاربر`:"محصول"} با مشکل مواجه شده  است .`,
        {
          position: "top-center",
          duration: 4000,
          style: {
            background: "#13131a",
            color: "#fff",
            border: "1px solid #2a2a32",
            borderRadius: "50px",
          },
        },
      );
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { addItem, loading, error };
}

export default useAdd;

