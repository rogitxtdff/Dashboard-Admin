import TableHeadeCell from "../../Components/common/Table/elements/TableHeadeCell";
import TableBody from "../../Components/common/Table/elements/TableBody";
import TableHead from "../../Components/common/Table/elements/TableHead";
import TableCell from "../../Components/common/Table/elements/TableCell";
import TableRow from "../../Components/common/Table/elements/TableRow";
import ChangeRoleUser from "./components/ChangeRoleUser";
import Table from "../../Components/common/Table/Table";
import { usersTableHeader } from "../../utility/users";
import Loading from "../../Components/common/Loading";
import RemoveUser from "./components/RemoveUser";
import useDelete from "../../Hooks/useDelete";
import useUpdate from "../../Hooks/useUpdate";
import useFetch from "../../Hooks/useFech";
import { useState } from "react";

function UserTableView() {
  const {
    data: allUsers,
    loading: getLoading,
    refetch,
  } = useFetch("users");
  const { deleteItem } = useDelete("users");
  const { updateItem } = useUpdate("users");

  const [usersData, setUsersData] = useState([]);
  const [editedUser, setEditedUser] = useState(null);

  const deleteUser = async (id) => await deleteItem(id, refetch);

  const editUser = async (updatedUser) => await updateItem(updatedUser._id, updatedUser, refetch);

  if (getLoading) {
    return <Loading></Loading>;
  }

  return (
    <Table
      header={{ title: `${allUsers.length}  تعداد کاربر `, button: null }}
      pagenation={{
        item: allUsers,
        setItem: setUsersData,
        numberOfPage: 8,
      }}
    >
      <TableHead>
        {usersTableHeader.map((item) => (
          <TableHeadeCell key={item.id}>{item.title}</TableHeadeCell>
        ))}
      </TableHead>
      <TableBody>
        {usersData.map((item) => (
          <TableRow key={item._id}>
            <TableCell>
              {item._id.slice(0, 8)}
              {"..."}
            </TableCell>
            <TableCell>
              {item.firstname} {item.lastname}
            </TableCell>
            <TableCell>{item.username}</TableCell>
            <TableCell>
              <div className="text-blue-500 cursor-pointer underline decoration-1 decoration-blue-500">
                {item.email}
              </div>
            </TableCell>
            <TableCell>{item.age}</TableCell>
            <TableCell>{item.city}</TableCell>
            <TableCell>
              <div className=" flex justify-start items-center gap-2">
                <RemoveUser item={item} handleRemove={deleteUser} />
                <ChangeRoleUser
                  item={item}
                  handleEdite={editUser}
                  editedUser={editedUser}
                  setEditedUser={setEditedUser}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default UserTableView;

