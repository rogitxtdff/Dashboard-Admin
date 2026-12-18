import { commentStatuses } from "../../../utility/comments";
import Modal from "../../../Components/common/Modal";
import { FaEdit } from "react-icons/fa";
import { useState } from "react";
import clsx from "clsx";

function EditeComment({ item, onSave }) {
  const [editedComment, setEditedComment] = useState(item);

  const trigger = (
    <button
      type="button"
      onClick={() => setEditedComment({ ...item })}
      aria-label={`ویرایش دیدگاه ${item.id}`}
      className="flex items-center gap-3 cursor-pointer"
    >
      <span className="text-blue-500 underline decoration-1 decoration-blue-500">
        {`${item.content.slice(0, 15)} ...`}
      </span>
      <FaEdit className="text-blue-500" />
    </button>
  );

  return (
    <Modal
      title="ویرایش دیدگاه"
      Triger={trigger}
      onSubmit={() => onSave(editedComment)}
    >
      <div className="w-full flex flex-col gap-4">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor={`content-${item.id}`}>متن دیدگاه:</label>
          <textarea
            id={`content-${item.id}`}
            value={editedComment.content}
            disabled={true}
            className="w-full min-h-[120px] resize-y rounded-md border border-gray-300 bg-transparent p-2 leading-6 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <p>وضعیت دیدگاه:</p>
          <div className="flex flex-wrap gap-2">
            {commentStatuses.map((status) => (
              <label
                key={status.value}
                htmlFor={`status-${item.id}-${status.value}`}
                className={clsx(
                  "flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5",
                  status.color === "green"
                    ? "border-green-500/50 bg-green-500/10 text-green-400"
                    : status.color === "orange"
                      ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-400"
                      : "border-red-500/50 bg-red-500/10 text-red-400",
                )}
              >
                <input
                  id={`status-${item.id}-${status.value}`}
                  name={`status-${item.id}`}
                  type="radio"
                  value={status.value}
                  checked={editedComment.status === status.value}
                  onChange={() =>
                    setEditedComment((currentComment) => ({
                      ...currentComment,
                      status: status.value,
                    }))
                  }
                />
                <span>{status.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default EditeComment;

