import DynamicButton from "../../../Components/common/DynamicButton";
import SectionTitle from "../../../Components/common/SectionTitle";
import publicAsset from "../../../utility/publicAsset";

function LastProducts({products,length}) {
 

  return (
    <article className="rounded-md border border-[var(--border-light)] bg-[var(--bg-card)] p-5 md:p-8">
      <SectionTitle title="آخرین محصولات" />
      <div className="space-y-4 mt-5 mb-10">
        {[...products].reverse().map((product) => (
          <div key={product.id} className="flex items-center gap-4 rounded-md border border-[var(--border-light)] p-4">
            <img
              className="h-20 w-24 rounded-md object-cover"
              src={publicAsset("images/product-img.png")}
              alt={product.title}
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-bold">{product.title}</h3>
              <p className="mt-2 truncate text-sm text-[var(--text-muted)]">
               {product.description}
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                <strong className="text-[var(--text-primary)]">
                  {product.price.toLocaleString("fa-IR")}
                </strong>{" "}
                تومان
              </p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <DynamicButton
          title={`نمایش تمام محصولات (${length})`}
          link={"/products"}
        />
      </div>
    </article>
  );
}

export default LastProducts;

