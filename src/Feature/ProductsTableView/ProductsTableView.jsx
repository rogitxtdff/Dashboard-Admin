import ChangeVisibilityItem from "../LastProductsTable/components/ChangeVisibilityItem";
import TableHeadeCell from "../../Components/common/Table/elements/TableHeadeCell";
import TableCell from "../../Components/common/Table/elements/TableCell";
import TableHead from "../../Components/common/Table/elements/TableHead";
import TableBody from "../../Components/common/Table/elements/TableBody";
import TableRow from "../../Components/common/Table/elements/TableRow";
import RemoveItem from "../LastProductsTable/components/RemoveItem";
import EditItem from "../LastProductsTable/components/EditItem";
import { productTableHeader } from "../../utility/products";
import Table from "../../Components/common/Table/Table";
import publicAsset from "../../utility/publicAsset";

function ProductsTableView({
  productsData,
  setProductsData,
  allProducts,
  removeProduct,
  changeVisibilityitem,
  editedProduct,
  setEditedProduct,
  editProduct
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
    <Table
      header={{ title: `${allProducts.length} عدد محصول `, button: null }}
      pagenation={{
        item: allProducts,
        setItem: setProductsData,
        numberOfPage: 8,
      }}
    >
      <TableHead>
        {productTableHeader.map((item) => (
          <TableHeadeCell key={item.id}>{item.title}</TableHeadeCell>
        ))}
      </TableHead>
      <TableBody>
        {productsData.map((item) => (
          <TableRow key={item._id}>
            <TableCell>{`${item._id.slice(0, 8)}...`}</TableCell>
            <TableCell>{item.title}</TableCell>
            <TableCell>
              <img
                className="w-[70px] h-[40px] rounded-md"
                src={publicAsset("images/product-img.png")}
                alt="item.image"
              />
            </TableCell>
            <TableCell>{generateFlagPublished(item.isPublished)}</TableCell>
            <TableCell>{item.price.toLocaleString("fa-IR")}</TableCell>
            <TableCell>{item.entity.toLocaleString("fa-IR")}</TableCell>
            <TableCell>
              <div className=" flex  items-center gap-2">
                <RemoveItem item={item} handleRemove={removeProduct} />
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
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default ProductsTableView;

