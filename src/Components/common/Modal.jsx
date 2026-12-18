import { IoMdClose } from "react-icons/io";
import { createPortal } from "react-dom";
import React from "react";

function Modal({ Triger, onSubmit, children, title }) {
  const [isOpen, setIsOpen] = React.useState(false);


  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);



  const handleConfirm = () => {
    onSubmit();
    handleClose();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") handleClose();
  };

  return (
    <>
      <div onClick={handleOpen}>{Triger}</div>

      {isOpen &&
        createPortal(
          <div className="fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-black/30 px-4 py-6 backdrop-blur-xs">
            <div
              tabIndex={-1}
              className="max-h-[calc(100dvh-3rem)] w-full max-w-[350px] overflow-y-auto rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] text-[var(--text-primary)]"
              onKeyDown={handleKeyDown}
            >
              <div className="w-full flex justify-between items-center h-[60px] border-b border-gray-200/40 px-3">
                <p className="text-white text-lg">{title}</p>
                <span
                  onClick={handleClose}
                  className=" p-1 border border-red-500 rounded-md text-red-500 cursor-pointer hover:bg-red-500 hover:text-white duration-300"
                >
                  <IoMdClose className="text-lg" />
                </span>
              </div>
              <div
                dir="rtl"
                className="flex w-full items-center justify-center px-3 py-5 text-right leading-7"
              >
                {children}
              </div>
              <div className="w-full flex justify-end items-center h-[60px] border-t border-gray-200/40 px-3">
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={handleClose}
                    className="px-3 py-1 border-gray-200 text-gray-200 rounded-md border hover:bg-gray-100/10  duration-300  cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="px-3 py-1 bg-green-600 text-white hover:bg-green-500/40 duration-300 rounded-md  cursor-pointer"
                  >
                    تایید
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export default Modal;

