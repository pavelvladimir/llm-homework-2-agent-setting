"use client";

import { startTransition, useDeferredValue, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type ProductSearchProps = {
  initialQuery: string;
  facets: string[];
};

export function ProductSearch({
  initialQuery,
  facets,
}: ProductSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);

    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (nextQuery) {
        params.set("q", nextQuery);
      } else {
        params.delete("q");
      }

      const nextUrl = params.toString()
        ? `/products?${params.toString()}`
        : "/products";

      router.replace(nextUrl);
    });
  }

  return (
    <section>
      <label htmlFor="product-query">Search products</label>
      <input
        id="product-query"
        value={query}
        onChange={(event) => updateQuery(event.target.value)}
        placeholder="Search by product or category"
      />

      <p>Filtering for: {deferredQuery || "all products"}</p>

      <div>
        {facets.map((facet) => (
          <button key={facet} type="button" onClick={() => updateQuery(facet)}>
            {facet}
          </button>
        ))}
      </div>
    </section>
  );
}
