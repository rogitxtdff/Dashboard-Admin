import Modal from "../../../Components/common/Modal";
import { FaEye } from "react-icons/fa";
import clsx from "clsx";

function ChangeVisibilityItem({ item, handelChangeVisibility }) {
  const Triger = () => {
    return (
      <button className="text-lg text-blue-500 cursor-pointer">
        <FaEye />
      </button>
    );
  };
  return (
    <Modal
      title={"تغییر وضعیت نمایش"}
      Triger={Triger()}
      onSubmit={() => handelChangeVisibility(item._id ,item)}
    >
      <p>
        ایا از{" "}
        <span>
          <strong
            className={clsx(
              item.isPublished ? "text-red-500" : "text-green-500",
            )}
          >
            {item.isPublished ? "خصوصی" : "عمومی"}
          </strong>
        </span>{" "}
        کردن محصول اطمینان دارید؟
      </p>
    </Modal>
  );
}

export default ChangeVisibilityItem;

