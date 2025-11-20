import { deleteProduct, getProducts } from "@/actions/productActions"
import { Product } from "@/types/product";
import ProductsDetail from "./product.detail";

// use to say that this has to be dynamically rendered in server
export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams
}: { searchParams: Promise<{ query?: string }> }
) {

  const { query } = await searchParams;
  const products: Product[] = await getProducts(query);

  return (
    <>
      <ProductsDetail products={products} />
    </>
  )
}