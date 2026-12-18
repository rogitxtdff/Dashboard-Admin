import { BASE_API_URL } from "../utility/api";
import toast from "react-hot-toast";
import { useState } from "react";

function useDelete(title) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function deleteItem(id, reLoade) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${BASE_API_URL}/${title}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      setLoading(false);
      toast.success(
        `${title == "users" ? "کاربر" : "محصول "} مورد نظر با موفقیت حذف شد`,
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

      reLoade();
    } catch (error) {
      setError(error.message);
      setLoading(false);
      toast.error(
        `خطا در حذف ${title == "users" ? "کاربر" : "محصول "} . لطفا دوباره تلاش کنید      `,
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
    }
  }

  return { loading, error, deleteItem };
}

export default useDelete;

