import Modal from "../../../Components/common/Modal";
import { FaTrashAlt } from "react-icons/fa";

function RemoveUser({ item, handleRemove }) {
  const Triger = () => {
    return (
      <button className="text-md text-red-500 cursor-pointer">
        <FaTrashAlt />
      </button>
    );
  };
  return (
    <Modal title={'حذف کاربر'} Triger={Triger()} onSubmit={() => handleRemove(item._id)}>
      <p dir="rtl" className="w-full break-words text-right leading-8 text-[var(--text-primary)]">
        آیا از حذف کاربر{" "}
        <span className="inline-block max-w-full break-words rounded-md bg-red-500/5 px-2.5 py-0.5 align-middle text-red-500">
          <bdi dir="auto">{item.firstname} {item.lastname}</bdi>
        </span>{" "}
        اطمینان دارید؟
      </p>
    </Modal>
  );
}

export default RemoveUser

