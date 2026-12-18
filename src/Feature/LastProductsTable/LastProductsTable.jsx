import TableHeadeCell from "../../Components/common/Table/elements/TableHeadeCell";
import TableBody from "../../Components/common/Table/elements/TableBody";
import TableHead from "../../Components/common/Table/elements/TableHead";
import TableCell from "../../Components/common/Table/elements/TableCell";
import TableRow from "../../Components/common/Table/elements/TableRow";
import ChangeVisibilityItem from "./components/ChangeVisibilityItem";
import { productTableHeaderHome } from "../../utility/products";
import Table from "../../Components/common/Table/Table";
import RemoveItem from "./components/RemoveItem";
import { GoArrowUpRight } from "react-icons/go";
import EditItem from "./components/EditItem";
import { NavLink } from "react-router";
import { useState } from "react";

function LastProductsTable({
  changeVisibilityitem,
  setEditedProduct,
  removeProduct,
  editedProduct,
  allProducts,
  editProduct,
}) {
  const [lastProducts, setLastProducts] = useState([]);

  const Button = () => {
    return (
      <NavLink
        to={"/products"}
        className="flex justify-center items-center gap-1 text-blue-600 "
      >
        <span>مشاهده همه</span>
        <GoArrowUpRight />
      </NavLink>
    );
  };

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
    <Table
      header={{ title: "آخرین محصولات", Button: Button() }}
      pagenation={{
        item: allProducts,
        setItem: setLastProducts,
        numberOfPage: 8,
      }}
    >
      <TableHead>
        {productTableHeaderHome.map(({ id, title }) => (
          <TableHeadeCell key={id}>{title}</TableHeadeCell>
        ))}
      </TableHead>

      <TableBody>
        {lastProducts?.map((product) => {
          return (
            <TableRow key={product._id}>
              <TableCell>{`${product._id.slice(0, 8)} ...`}</TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>
                {generateFlagPublished(product.isPublished)}
              </TableCell>
              <TableCell>{`${product.price.toLocaleString("fa-IR")} تومان`}</TableCell>
              <TableCell>
                <div className=" flex  items-center gap-2">
                  <RemoveItem item={product} handleRemove={removeProduct} />
                  <ChangeVisibilityItem
                    item={product}
                    handelChangeVisibility={changeVisibilityitem}
                  />
                  <EditItem
                    item={product}
                    editedProduct={editedProduct}
                    setEditedProduct={setEditedProduct}
                    handleEdite={editProduct}
                  />
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

export default LastProductsTable;
