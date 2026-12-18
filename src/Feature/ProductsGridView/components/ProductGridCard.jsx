import ChangeVisibilityItem from "../../LastProductsTable/components/ChangeVisibilityItem";
import RemoveItem from "../../LastProductsTable/components/RemoveItem";
import EditItem from "../../LastProductsTable/components/EditItem";
import publicAsset from "../../../utility/publicAsset";

function ProductGridCard({
  description,
  title,
  price,
  isPublished,
  entity,
  item,
  removeItem,
  changeVisibilityitem,
  editProduct,
  editedProduct,
  setEditedProduct,
}) {
  const generateFlagPublished = (published) => {
    if (published) {
      return (
        <span className="rounded-md border border-green-400/50 bg-green-400/10 px-2 py-1 text-green-400">
          عمومی
        </span>
      );
    }
    return (
      <span className="rounded-md border border-red-400/50 bg-red-400/10 px-2 py-1 text-red-400">
        خصوصی
      </span>
    );
  };
  return (
    <article className="min-w-0 overflow-hidden rounded-[11px] border border-[#29292f] bg-[#141419] transition hover:-translate-y-[3px] hover:border-[#41414a]">
      <div className="relative h-[170px] w-full overflow-hidden bg-gradient-to-br from-[#1d3849] to-[#18232e] sm:h-[190px]">
        <img
          className="absolute inset-0 block h-full w-full object-cover"
          src={publicAsset("images/product-img.png")}
          alt={title}
        />
      </div>
      <div className="p-3.5">
        <h1 className="m-0 mb-[7px] truncate text-[18px] font-bold">{title}</h1>
        <p className="m-0 h-[42px] overflow-hidden text-[14px] sm:text-[13px] leading-[1.9] text-[#85858f]">
          {description}
        </p>
        <div className="mt-1 flex items-center justify-between gap-1.5 text-[14px]">
          {generateFlagPublished(isPublished)}
          <span className="whitespace-nowrap text-[#aaa] ">
            موجودی: {entity}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#29292f] pt-[11px]">
          <span className="whitespace-nowrap text-[15px] font-bold sm:text-[16px]">
            {`${price.toLocaleString("fa-IR")} تومان`}
          </span>
          <div className="flex gap-[9px] text-[17px]">
            <RemoveItem item={item} handleRemove={removeItem} />
            <ChangeVisibilityItem
              item={item}
              handelChangeVisibility={changeVisibilityitem}
            />
            <EditItem
              item={item}
              editedProduct={editedProduct}
              setEditedProduct={setEditedProduct}
              handleEdite={editProduct}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductGridCard;

