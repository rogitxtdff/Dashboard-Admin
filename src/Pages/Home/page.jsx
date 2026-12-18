import LastProductsTable from "../../Feature/LastProductsTable/LastProductsTable";
import QuickOverview from "../../Feature/QuickOverview/QuickOverview";
import DynamicButton from "../../Components/common/DynamicButton";
import DetailsInfo from "../../Feature/DetailsInfo/DetailsInfo";
import SectionTitle from "../../Components/common/SectionTitle";
import Summerise from "../../Feature/Summerise/Summerise";
import Loading from "../../Components/common/Loading";
import { comments } from "../../utility/comments";
import { tickets } from "../../utility/tickets";
import useDelete from "../../Hooks/useDelete";
import useUpdate from "../../Hooks/useUpdate";
import useFetch from "../../Hooks/useFech";
import { useState } from "react";

function Home() {
  const {
    data: products,
    loading: loadingFechProducts,
    refetch,
  } = useFetch("products");
  const { deleteItem } = useDelete("products");
  const { updateItem } = useUpdate("products");
  const [editedProduct, setEditedProduct] = useState(null);
  const {
    data: users,
    loading: loadingFechUsers,
  } = useFetch("users");

  

  const removeProduct = async (itemId) => await deleteItem(itemId, refetch);

  const changeVisibilityitem = async (itemId, item) => {
    item = { ...item, isPublished: !item.isPublished };
    await updateItem(itemId, item, refetch);
  };

  const editProduct = async (id, updateProduct) =>
    await updateItem(id, updateProduct, refetch);

  if (loadingFechUsers || loadingFechProducts) {
    return <Loading></Loading>;
  }

  return (
    <>
      <div>
        <SectionTitle title="داشبورد">
          <DynamicButton title={"ایجاد محصول"} link={"/products"} />
        </SectionTitle>
        <Summerise
          commentsCount={comments.length}
          productsCount={products.length}
          ticketsCount={tickets.length}
          usersCount={users.length}
        />
      </div>
      <div>
        <DetailsInfo
          productsCount={products.length}
          commentsCount={comments.length}
          ticketsCount={tickets.length}
          usersCount={users.length}
        />
        <LastProductsTable
          changeVisibilityitem={changeVisibilityitem}
          setEditedProduct={setEditedProduct}
          removeProduct={removeProduct}
          editedProduct={editedProduct}
          editProduct={editProduct}
          allProducts={products}
        />
        <QuickOverview
          last5products={[...products].slice(-5)}
          last5users={[...users].slice(-5)}
          productsLength={products.length}
          usersLength={users.length}
        />
      </div>
    </>
  );
}

export default Home;

