import { deleteProduct } from "@/actions/productActions"
import { Product } from "@/types/product";
import { revalidatePath } from "next/cache";
import Link from "next/link";

// use to say that this has to be dynamically rendered in server
export const dynamic = 'force-dynamic';

export default function ProductsDetail({ products }: { products: Product[] }) {

  const handleDelete = async (id: number) => {
    "use server"
    await deleteProduct(id);
    revalidatePath("/products");
  }

  return (
    <>
      <div className="flex items-center justify-center mt-20">
        <div className="w-100">
          <h1 className="text-2xl text-center font-bold">
            <Link href="/">
              Search Products
            </Link>
          </h1>
          <div className="flex items-center justify-center">
            <Link href="/form-data"
              className="mx-4 text-center mt-3 block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500">
              Add Product
            </Link>
          </div>
          <ul className="space-y-4 p-4">
            {products.map((product) => (
              <li key={product.id}
                className="p-4 bg-white shadow-md rounded-lg text-gray-700"
              >
                <h2 className="text-xl font-semibold">
                  <Link href={`/products/${product.id}`}>{product.title}</Link>
                </h2>
                <p>{product.description}</p>
                <div className="relative">
                  <p className="text-lg font-medium">${product.price}</p>
                  <form action={handleDelete.bind(null, product.id)}>
                    <button
                      type="submit"
                      className="text-sm absolute right-0 bottom-1 px-2 py-1 mt-4 text-white 
                       bg-red-500 hover:bg-red-900 rounded cursor-pointer">
                      Delete
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}