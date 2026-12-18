import { BASE_API_URL } from "../utility/api";
import toast from "react-hot-toast";
import { useState } from "react";

function useUpdate(titelApi) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const generateItem = (item) => {

    if (titelApi == "users") {
      return {
        firstname: item.firstname,
        lastname: item.lastname,
        username: item.username,
        email: item.email,
        age: Number(item.age),
        city: item.city,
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

  async function updateItem(id, data, reLoade) {
    setLoading(true);
    setError(null);

    const item = generateItem(data);

    try {
      const res = await fetch(`${BASE_API_URL}/${titelApi}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
     
      const responseText = await res.text();
      reLoade();
      toast.success(
        `${titelApi=='users'? 'کاربر':"محصول"} مورد نظر با موفقیت اپدیت شد`,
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
      return responseText ? JSON.parse(responseText) : null;
    } catch (err) {
      setError(err);
      toast.error(
        `خطا در اپدیت کردن ${titelApi=='users'? 'کاربر':"محصول"} به وچود امده . `,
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

  return { updateItem, loading, error };
}

export default useUpdate;

