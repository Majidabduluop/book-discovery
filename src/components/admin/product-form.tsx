"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValue = {
  name: string;
  description: string;
  category: string;
  image: FileList;
};

export default function ProductForm() {
  const { register, handleSubmit } = useForm<FormValue>();

  async function submit(values: FormValue) {
    const supabase = createClient();

    const file = values.image[0];
    const fileName = `${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(fileName, file);

    if (uploadError) {
      console.error(uploadError.message);
      return;
    }

    const { data: imageData } = supabase.storage
      .from("product-images")
      .getPublicUrl(fileName);

    const imageUrl = imageData.publicUrl;

    const { error: insertError } = await supabase.from("products").insert({
      name: values.name,
      description: values.description,
      category: values.category,
      image_url: imageUrl,
    });

    if (insertError) {
      console.error(insertError.message);
      return;
    }

    console.log("Product added successfully");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 text-white">
      {/* Background decoration */}
      <div className="absolute left-[-100px] top-[-100px] h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-100px] h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl">
        <Link
          href="/protected/admin"
          className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-400/40 hover:bg-white/10 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          Back to Admin
        </Link>

        <Card className="w-full border-white/10 bg-white/5 text-white shadow-2xl backdrop-blur-xl">
          <CardHeader className="space-y-3 border-b border-white/10 p-6 md:p-8">
            <div className="w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              Product Management
            </div>

            <CardTitle className="text-2xl font-bold md:text-3xl">
              Add New Product
            </CardTitle>

            <CardDescription className="text-slate-400">
              Enter the product information and upload an image.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit(submit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-200">
                  Product Name
                </Label>

                <Input
                  id="name"
                  placeholder="Enter product name"
                  className="h-11 border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/20"
                  {...register("name")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-slate-200">
                  Description
                </Label>

                <Textarea
                  id="description"
                  placeholder="Enter product description"
                  rows={5}
                  className="resize-none border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/20"
                  {...register("description")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-slate-200">
                  Category
                </Label>

                <Input
                  id="category"
                  placeholder="For example: Clothes"
                  className="h-11 border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/20"
                  {...register("category")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image" className="text-slate-200">
                  Product Image
                </Label>

                <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-3 transition hover:border-blue-400/50 hover:bg-white/10">
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="cursor-pointer border-0 bg-transparent text-slate-300 file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-500"
                    {...register("image")}
                  />
                </div>

                <p className="text-xs text-slate-500">
                  Upload a JPG, PNG, or WebP image.
                </p>
              </div>

              <Button
                type="submit"
                className="h-11 w-full bg-blue-600 font-medium text-white transition hover:bg-blue-500"
              >
                Add Product
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}