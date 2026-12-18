import ProductsInsertFilds from "../../Feature/ProductsInsertFilds/ProductsInsertFilds.jsx";
import ProductsTableView from "../../Feature/ProductsTableView/ProductsTableView.jsx";
import ProductsGridView from "../../Feature/ProductsGridView/ProductsGridView";
import SectionTitle from "../../Components/common/SectionTitle";
import useLocalStorage from "../../Hooks/useLocalStorage.jsx";
import Loading from "../../Components/common/Loading.jsx";
import Modal from "../../Components/common/Modal.jsx";
import useDelete from "../../Hooks/useDelete.jsx";
import useUpdate from "../../Hooks/useUpdate.jsx";
import useFetch from "./../../Hooks/useFech.jsx";
import { IoGridOutline } from "react-icons/io5";
import useAdd from "../../Hooks/useAdd.jsx";
import { FaPlus } from "react-icons/fa6";
import { FiTable } from "react-icons/fi";
import { useState } from "react";

function Products() {
  const {
    data: allProducts,
    loading: getLoading,
    refetch,
  } = useFetch("products");

  const { addItem } = useAdd("products");
  const { deleteItem } = useDelete("products");
  const { updateItem } = useUpdate("products");
  const [Layout, setItem] = useLocalStorage("productsLayout", "TABLE");
  const [productsData, setProductsData] = useState([]);
  const [editedProduct, setEditedProduct] = useState(null);

  const [newProducts, setNewProducts] = useState({
    entity: 100,

    title: "",
    isPublished: false,
    description: "",
    price: null,
  });

  const removeProduct = async (itemId) => await deleteItem(itemId, refetch);

  const insertProduct = async () => await addItem(newProducts, refetch);

  const changeVisibilityitem = async (itemId, item) => {
    item = { ...item, isPublished: !item.isPublished };
    await updateItem(itemId, item, refetch);
  };

  const editProduct = async (id, updateProduct) =>
    await updateItem(id, updateProduct, refetch);

  const Button = () => {
    return (
      <button className="rounded-md border border-green-400 bg-green-400 px-4 py-3 text-black text-sm hover:bg-green-400/90 font-bold cursor-pointer">
        <div className="flex justify-center items-center gap-2">
          <FaPlus className="text-xs" />
          <span>ایجاد محصول</span>
        </div>
      </button>
    );
  };

  if (getLoading) {
    return <Loading></Loading>;
  }
  return (
    <>
      <SectionTitle title="محصولات">
        <button
          className="rounded-md border border-[var(--border-light)] p-3 text-sm hover:bg-[#ffffff10] text-white cursor-pointer"
          onClick={() => {
            Layout == "TABLE" ? setItem("GRID") : setItem("TABLE");
          }}
        >
          {Layout == "GRID" ? (
            <FiTable className="text-lg" />
          ) : (
            <IoGridOutline className="text-lg" />
          )}
        </button>

        <Modal
          title={"محصول جدید"}
          Triger={<Button />}
          onSubmit={insertProduct}
        >
          <ProductsInsertFilds
            newProducts={newProducts}
            setNewProducts={setNewProducts}
          />
        </Modal>
      </SectionTitle>

      {Layout == "GRID" ? (
        <ProductsGridView
          allProducts={allProducts}
          editProduct={editProduct}
          productsData={productsData}
          removeProduct={removeProduct}
          editedProduct={editedProduct}
          setProductsData={setProductsData}
          setEditedProduct={setEditedProduct}
          changeVisibilityitem={changeVisibilityitem}
        />
      ) : (
        <ProductsTableView
          allProducts={allProducts}
          editProduct={editProduct}
          productsData={productsData}
          editedProduct={editedProduct}
          removeProduct={removeProduct}
          setProductsData={setProductsData}
          setEditedProduct={setEditedProduct}
          changeVisibilityitem={changeVisibilityitem}
        />
      )}
    </>
  );
}

export default Products;

