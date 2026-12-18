import DynamicButton from "../../../Components/common/DynamicButton";
import SectionTitle from "../../../Components/common/SectionTitle";
import publicAsset from "../../../utility/publicAsset";

function Lastusers({ users ,length}) {
  return (
    <article className="rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-5 md:p-8 max-h-fit">
      <SectionTitle title="آخرین کاربران" />
      <div className="space-y-4 mt-5 mb-10">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 rounded-md border border-[var(--border-light)] p-3"
          >
            <img
              className="h-12 w-12 rounded-full object-cover"
              src={publicAsset("images/profile-avatar.jpg")}
              alt={user.userName}
            />
            <div>
              <p>
                کاربر{" "}
                <strong className="text-green-500">{user.firstname}{' '}{user.lastname}</strong> در
                سایت ثبت نام کرد
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {user.email}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div>
        <DynamicButton
          title={`نمایش تمام کاربران (${length})`}
          link={"/users"}
        />
      </div>
    </article>
  );
}

export default Lastusers;

