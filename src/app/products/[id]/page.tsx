import { getProduct } from "@/actions/productActions"
import EditProductForm from "./product-edit";
import { Product } from "@/types/product";
import { notFound } from "next/navigation";


export default async function EditProductPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product: Product = await getProduct(parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <EditProductForm product={product} />
  )
}