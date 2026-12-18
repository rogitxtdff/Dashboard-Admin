const usersRoles = [
  { label: "کاربر", value: "USER", color: "green" },
  { label: "مدیر", value: "ADMIN", color: "blue" },
  { label: "پشتیبانی", value: "SUPPORT", color: "yellow" },
];

const usersTableHeader = [
  {
    id: "id",
    title: "شناسه",
  },
  {
    id: "fullName",
    title: "نام و نام خانوادگی",
  },
  {
    id: "userName",
    title: "نام کاربری",
  },
  {
    id: "email",
    title: "ادرس ایمیل",
  },
  {
    id: "age",
    title: "سن",
  },
  {
    id: "city",
    title: "شهر",
  },
  {
    id: "Action ",
    title: "عملیات",
  },
];
export { usersRoles, usersTableHeader };
