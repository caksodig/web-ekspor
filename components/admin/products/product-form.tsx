"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { uploadImage } from "@/lib/supabase";

const productSchema = z.object({
  nama: z.string().min(1, "Name is required"),
  deskripsi: z.string().min(1, "Description is required"),
  harga: z.coerce.number().min(0, "Price must be greater than or equal to 0"),
  stokMOQ: z.coerce
    .number()
    .int()
    .min(1, "Minimum order quantity must be at least 1"),
  kategori: z.string().min(1, "Category is required"),
});

interface ProductFormProps {
  initialData?: any;
}

export function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData || {
      nama: "",
      deskripsi: "",
      harga: 0,
      stokMOQ: 1,
      kategori: "",
    },
  });

  async function onSubmit(values: z.infer<typeof productSchema>) {
    setIsLoading(true);
    try {
      const imageInput =
        document.querySelector<HTMLInputElement>("#image-upload");
      let imageUrl = initialData?.gambar || "";

      if (imageInput?.files?.length) {
        imageUrl = await uploadImage(imageInput.files[0], "products");
      }

      const productData = {
        ...values,
        gambar: imageUrl,
      };

      if (initialData) {
        await fetch(`/api/products`, {
          method: "PUT",
          body: JSON.stringify({ ...productData, id: initialData.id }),
        });
        toast.success("Product updated successfully");
      } else {
        await fetch("/api/products", {
          method: "POST",
          body: JSON.stringify(productData),
        });
        toast.success("Product created successfully");
      }

      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="nama"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deskripsi"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <FormField
            control={form.control}
            name="harga"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="stokMOQ"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Minimum Order Quantity</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="kategori"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div>
          <FormLabel>Image</FormLabel>
          <Input
            id="image-upload"
            type="file"
            accept="image/*"
            disabled={isLoading}
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {initialData ? "Update" : "Create"} Product
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => router.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  );
}
