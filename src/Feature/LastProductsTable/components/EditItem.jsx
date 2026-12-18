import Modal from "../../../Components/common/Modal";
import { FaEdit } from "react-icons/fa";

import ProductsInsertFilds from "../../ProductsInsertFilds/ProductsInsertFilds";

function EditItem({ item, editedProduct, setEditedProduct, handleEdite }) {
  const Triger = () => {
    return (
      <button
        type="button"
        onClick={() => setEditedProduct({ ...item })}
        className="text-lg text-green-500 cursor-pointer"
      >
        <FaEdit />
      </button>
    );
  };

  return (
    <Modal
      title="ویرایش اطلاعات محصول"
      Triger={Triger()}
      onSubmit={() => handleEdite(item._id , editedProduct)}
    >

      <ProductsInsertFilds newProducts={editedProduct} setNewProducts={setEditedProduct} />
    </Modal>
  );
}

export default EditItem;

