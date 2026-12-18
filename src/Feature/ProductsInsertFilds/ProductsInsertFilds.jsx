function ProductsInsertFilds({ newProducts, setNewProducts }) {
  const filds = [
    { title: "عنوان محصول", id: "title", type: "text" },
    { title: "نمایش محصول", id: "isPublished", type: "select" },
    { title: "قیمت محصول", id: "price", type: "number" },
    { title: "تعداد محصول", id: "entity", type: "number" },
    { title: "توضیحات محصول", id: "description", type: "textaria" },
  ];

  const handelerChange = (id, value) => {
    setNewProducts({
      ...newProducts,
      [id]: id === "isPublished" ? value === "true" : value,
    });
  };

  return (
    <div className="w-full flex flex-col justify-center items-center gap-4">
      {filds.map((fild) => (
        <div
          key={fild.id}
          className="w-full flex  flex-col justify-center items-start gap-2 "
        >
          <label
            className="text-sm text-gray-400"
            htmlFor={fild.id}
          >{`${fild.title} :`}</label>

          {fild.type === "select" ? (
            <select
              value={String(Boolean(newProducts?.[fild.id]))}
              onChange={(event) => handelerChange(fild.id, event.target.value)}
              className="w-full border border-gray-400 rounded-md p-2"
              id={fild.id}
              name={fild.id}
            >
              <option className="text-black" value="true">
                عمومی
              </option>
              <option className="text-black" value="false">
                خصوصی
              </option>
            </select>
          ) : fild.type === "textaria" ? (
            <textarea
              onChange={(event) => handelerChange(fild.id, event.target.value)}
              className="w-full border border-gray-400 rounded-md p-2"
              id={fild.id}
              name={fild.id}
              value={newProducts?.[fild.id] || ""}
            />
          ) : (
            <input
              onChange={(event) => handelerChange(fild.id, event.target.value)}
              className="w-full border border-gray-400 rounded-md p-2"
              value={newProducts?.[fild.id] || ""}
              id={fild.id}
              name={fild.id}
              type={fild.type}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default ProductsInsertFilds;
