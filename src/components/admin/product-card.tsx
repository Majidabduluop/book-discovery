import { Button } from "@/components/ui/button";
import DeleteProductButton from "./delete-product-button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="mt-12 group w-full max-w-[300px] gap-0 overflow-hidden border border-slate-700 bg-slate-900 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl">
      <div className="overflow-hidden bg-slate-800">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="gap-2 p-4">
        <p className="w-fit rounded-full bg-blue-500/15 px-2.5 py-1 text-xs font-medium text-blue-300">
          {product.category}
        </p>

        <CardTitle className="line-clamp-1 text-lg font-semibold">
          {product.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-4 pb-4">
        <p className="line-clamp-2 text-sm leading-5 text-slate-400">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="flex gap-2 border-t border-slate-700 p-4">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 border-slate-600 bg-transparent text-white hover:bg-slate-800 hover:text-white"
        >
          Edit
        </Button>

        <DeleteProductButton productId={product.id} />
      </CardFooter>
    </Card>
  );
}