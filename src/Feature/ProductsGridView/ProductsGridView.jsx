import Pagenation from "../../Components/common/Table/elements/Pagenation";
import ProductGridCard from "./components/ProductGridCard";

function ProductsGridView({
  allProducts,
  editProduct,
  productsData,
  removeProduct,
  editedProduct,
  setProductsData,
  setEditedProduct,
  changeVisibilityitem,
}) {
  return (
    <>
      <section
        className="mt-5 grid min-w-0 w-full  grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5"
        aria-label="محصولات"
      >
        {productsData.map((item) => (
          <ProductGridCard
            key={item._id}
            {...item}
            item={item}
            removeItem={removeProduct}
            changeVisibilityitem={changeVisibilityitem}
            editProduct={editProduct}
            editedProduct={editedProduct}
            setEditedProduct={setEditedProduct}
          ></ProductGridCard>
        ))}
      </section>
      <div>
        <Pagenation
          item={allProducts}
          setItem={setProductsData}
          numberOfPage={5}
        />
      </div>
    </>
  );
}

export default ProductsGridView;

