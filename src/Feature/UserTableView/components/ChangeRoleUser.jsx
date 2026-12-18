import Modal from "../../../Components/common/Modal";
import { FaEdit } from "react-icons/fa";
import UserFilds from "./UserFilds";

function ChangeRoleUser({ item, handleEdite, editedUser, setEditedUser }) {
  const trigger = (
    <button
      type="button"
      onClick={() => setEditedUser({ ...item })}
      aria-label={`ویرایش کاربر ${item.fullName}`}
      className="text-md text-blue-500 cursor-pointer"
    >
      <FaEdit />
    </button>
  );

  return (
    <Modal
      Triger={trigger}
      title="ویرایش اطلاعات کاربر"
      onSubmit={() => handleEdite(editedUser)}
    >
      <UserFilds user={editedUser} setEditedUser={setEditedUser} />
    </Modal>
  );
}

export default ChangeRoleUser;

