import { usersRoles } from "../../../utility/users";
import clsx from "clsx";

function UserFilds({ user, setEditedUser }) {
  const fields = [
    { title: "نام", id: "firstname", type: "text" },
    { title: "نام خانوادگی", id: "lastname", type: "text" },
    { title: "نام کاربری", id: "username", type: "text" },
    { title: "سن", id: "age", type: "number" },
    { title: "ایمیل", id: "email", type: "email" },
    { title: "شهر", id: "city", type: "text" },
  ];

  const handleChange = (field, value) => {
    setEditedUser((currentUser) => ({ ...currentUser, [field]: value }));
  };

  return (
    <div className="w-full flex flex-col justify-center items-center gap-4">
      {fields.map((field) => (
        <div
          key={field.id}
          className="w-full flex flex-col justify-center items-start gap-2"
        >
          <label className="text-sm text-gray-400" htmlFor={field.id}>
            {field.title}:
          </label>
          {field.type === "radio" ? (
            <div className="w-full flex flex-wrap gap-2">
              {usersRoles.map((role) => (
                <label
                  key={role.value}
                  htmlFor={`user-role-${role.value}`}
                  className={clsx(
                    "flex gap-2 items-center rounded-md px-3 py-1.5 border cursor-pointer",
                    role.color === "green"
                      ? "border-green-400/50 bg-green-400/10 text-green-400"
                      : role.color === "blue"
                        ? "border-blue-400/50 bg-blue-400/10 text-blue-400"
                        : "border-yellow-400/50 bg-yellow-400/10 text-yellow-400",
                  )}
                >
                  <span>{role.label}</span>
                  <input
                    type="radio"
                    id={`user-role-${role.value}`}
                    name="role"
                    value={role.value}
                    checked={user?.role === role.value}
                    onChange={(event) =>
                      handleChange("role", event.target.value)
                    }
                  />
                </label>
              ))}
            </div>
          ) : (
            <input
              className="w-full border border-gray-400 rounded-md p-2"
              id={field.id}
              name={field.id}
              type={field.type}
              value={user?.[field.id] || ""}
              onChange={(event) => handleChange(field.id, event.target.value)}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default UserFilds;

