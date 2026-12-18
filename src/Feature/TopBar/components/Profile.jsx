import { IoMdNotifications } from "react-icons/io";
import publicAsset from "../../../utility/publicAsset";

function Profile() {
  return (
    <div className="flex items-center gap-3">
      <button
        aria-label="اعلان‌ها"
        className="grid h-10 w-10 place-items-center rounded-md border border-(--border-light) bg-(--bg-secondary) text-xl text-(--text-muted) hover:bg-green-400/80 hover:text-white duration-300 cursor-pointer"
      >
        <IoMdNotifications />
      </button>
      <span className="hidden h-9 w-px bg-(--border-light) sm:block"></span>
      <img
        className="h-10 w-10 rounded-full object-cover"
        src={publicAsset("images/profile.jpg")}
        alt="تصویر مدیر"
      />
      <div className="hidden sm:block">
        <p>محمد حسین ایرانی</p>
        <p className="text-xs text-(--text-muted)">برنامه نویس</p>
      </div>
    </div>
  );
}

export default Profile;
