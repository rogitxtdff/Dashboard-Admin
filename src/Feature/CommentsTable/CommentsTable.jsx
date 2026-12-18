import TableHeadeCell from "../../Components/common/Table/elements/TableHeadeCell";
import TableCell from "../../Components/common/Table/elements/TableCell";
import TableBody from "../../Components/common/Table/elements/TableBody";
import TableHead from "../../Components/common/Table/elements/TableHead";
import TableRow from "../../Components/common/Table/elements/TableRow";
import { comments, commentHeder } from "../../utility/comments";
import Table from "../../Components/common/Table/Table";
import EditeComment from "./components/EditeComment";
import { useState } from "react";

function CommentsTable() {
  const [allComments, setAllComments] = useState([...comments]);
  const [commentsData, setCommentsData] = useState(null);

  const editComment = (updatedComment) => {
    setAllComments((currentComments) =>
      currentComments.map((comment) =>
        comment.id === updatedComment.id ? updatedComment : comment,
      ),
    );
  };

  const generateFlagPublished = (status) => {
    if (status === "PUBLISHED") {
      return (
        <span className=" rounded-md border border-green-400/50 bg-green-400/10 px-2 py-1 text-green-400">
          منتشر شده
        </span>
      );
    }
    if (status === "PENDING") {
      return (
        <span className=" rounded-md border border-yellow-400/50 bg-yellow-400/10 px-2 py-1 text-yellow-400">
          در انتظار بررسی
        </span>
      );
    }
    return (
      <span className=" rounded-md border border-red-400/50 bg-red-400/10 px-2 py-1 text-red-400">
        رد شده
      </span>
    );
  };

  return (
    <Table
      header={{ title: `${allComments?.length} نظر`, Button: null }}
      pagenation={{
        item: allComments,
        setItem: setCommentsData,
        numberOfPage: 5,
      }}
    >
      <TableHead>
        {commentHeder.map((item) => (
          <TableHeadeCell key={item.id}>{item.title}</TableHeadeCell>
        ))}
      </TableHead>
      <TableBody>
        {commentsData?.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.author.fullName}</TableCell>
            <TableCell>{item.product.title}</TableCell>
            <TableCell>{generateFlagPublished(item.status)}</TableCell>
            <TableCell>
              <EditeComment item={item} onSave={editComment} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default CommentsTable;

