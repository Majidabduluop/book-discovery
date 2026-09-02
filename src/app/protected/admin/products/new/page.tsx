import ProductForm from "@/components/admin/product-form";
import Link from "next/link";

export default function NewProductPage() {
  return (
    <main>
      <h1>Add Product</h1>

      <ProductForm />
      <Link
      href="/protected/admin"
      className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
    >
      Back
    </Link>
    </main>
    
  );
}
