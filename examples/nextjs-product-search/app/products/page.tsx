import { ProductSearch } from "./product-search";
import { getProductFacets, getProducts } from "../../lib/get-products";

type ProductsPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { q = "" } = await searchParams;

  const productsPromise = getProducts(q);
  const facetsPromise = getProductFacets();

  const [products, facets] = await Promise.all([
    productsPromise,
    facetsPromise,
  ]);

  return (
    <main>
      <h1>Products</h1>
      <ProductSearch initialQuery={q} facets={facets} />

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong>
            <div>{product.category}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
