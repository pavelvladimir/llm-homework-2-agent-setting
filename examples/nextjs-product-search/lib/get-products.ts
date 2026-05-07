export type Product = {
  id: string;
  name: string;
  category: string;
};

const ALL_PRODUCTS: Product[] = [
  { id: "p_1", name: "Billing Insights", category: "analytics" },
  { id: "p_2", name: "Team Inbox", category: "collaboration" },
  { id: "p_3", name: "Subscription Guard", category: "billing" },
  { id: "p_4", name: "Flow Runner", category: "automation" },
];

export async function getProducts(query: string): Promise<Product[]> {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return ALL_PRODUCTS;
  }

  return ALL_PRODUCTS.filter((product) => {
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export async function getProductFacets(): Promise<string[]> {
  return ["analytics", "automation", "billing", "collaboration"];
}
