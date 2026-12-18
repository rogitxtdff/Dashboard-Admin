import Modal from "../../../Components/common/Modal";
import { FaTrashAlt } from "react-icons/fa";

function RemoveItem({ item, handleRemove }) {
  const Triger = () => {
    return (
      <button className="text-lg text-red-500 cursor-pointer">
        <FaTrashAlt />
      </button>
    );
  };
  return (
    <Modal title={'حذف محصول'} Triger={Triger()} onSubmit={() => handleRemove(item._id)}>
      <p dir="rtl" className="w-full break-words text-right leading-8 text-[var(--text-primary)]">
        آیا از حذف محصول{" "}
        <span className="inline-block max-w-full break-words rounded-md bg-red-500/5 px-2.5 py-0.5 align-middle text-red-500">
          <bdi dir="auto">{item.title}</bdi>
        </span>{" "}
        اطمینان دارید؟
      </p>
    </Modal>
  );
}

export default RemoveItem;

