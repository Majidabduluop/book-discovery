import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/admin/product-card"

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error.message);
  }

  return (
    <main className="p-6 mt-12 ">
      <h1 className="mb-6 text-3xl font-bold flex justify-center text-blue-900">Manage Products</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}

