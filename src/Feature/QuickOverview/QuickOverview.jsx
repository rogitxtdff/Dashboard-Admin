import LastProducts from "./components/Lastproducts";
import LastUsers from "./components/Lastusers";

function QuickOverview({
  productsLength,
  last5products,
  usersLength,
  last5users,
}) {
  return (
    <section className="mt-10 grid grid-cols-1 gap-6 2xl:grid-cols-[5fr_3fr]">
      <LastProducts length={productsLength} products={last5products} />
      <LastUsers length={usersLength} users={last5users} />
    </section>
  );
}

export default QuickOverview;

