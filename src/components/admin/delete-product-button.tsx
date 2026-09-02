"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

type DeleteProductButtonProps = {
  productId: string;
};

export default function DeleteProductButton({
  productId,
}: DeleteProductButtonProps) {
  async function handleDelete() {
    const supabase = createClient();

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productId);

    if (error) {
      console.error(error.message);
      return;
    }

    console.log("Product deleted");
  }

  return (
    <Button
      variant="destructive"
      onClick={handleDelete}
    >
      Delete
    </Button>
  );
}