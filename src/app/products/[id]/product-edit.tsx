"use client"

import { addProduct, getProduct, updateProduct } from "@/actions/productActions"
import { Submit } from "@/components/submit";
import { Product } from "@/types/product";
// import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { useActionState } from "react";
// import { useState } from "react"

type Errors = {
  title?: string;
  price?: string;
  descriptions?: string;
}

type FormState = {
  errors: Errors
}

export default function EditProductForm({ product }: { product: Product }) {

  const initialState: FormState = {
    errors: {}
  }

  // we are doing this as we do not have id in form data, so we bind id 
  // in the action function, and now the handle gets a new arg id as first
  const editProductWithId = handleSubmit2.bind(null, product.id);

  const [state, formAction, isPending] = useActionState(editProductWithId, initialState)

  

  // much easier, has to change the form onSubmit to action
  // prev State is givent only when we use useActionState!!!! in client component
  async function handleSubmit2(id: number, prevState: FormState, formData: FormData) {

    const title = formData.get("title") as string;
    const price = formData.get("price") as string;
    const description = formData.get("description") as string;

    const errors: Errors = {};
    if (!title) errors.title = "Title is required";
    if (!price) errors.price = "Price is requird";
    if (!description) errors.descriptions = "Description is required";

    if (Object.keys(errors).length > 0) {
      return { errors }
    }

    try {
      const res = await updateProduct(id, title, parseInt(price), description);
      if (!res.length) throw new Error("Error: Updating product failed!",)
    } catch (err) {
      console.log("Errror: ", err);
    } finally {

    }

    // revalidatePath("/products")
    redirect("/products")
  }

  return (
    <div className="flex items-center justify-center mt-20">
      <div className="w-100">
        <h1 className="text-2xl text-center font-bold">Add Product</h1>
        <form action={formAction} className="p-4 space-y-4 max-w-96">
          <div>
            <label className="text-white">
              Title
              <input
                type="text"
                className="text-white block w-full p-2 text-black border border-white-500 rounded"
                name="title"
                defaultValue={product.title}
              // onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            {state.errors.title && (<p className="text-red-500">{state.errors.title}</p>)}
          </div>
          <div>
            <label className="text-white">
              Price
              <input
                type="number"
                className="text-white border-white block w-full p-2 text-black border rounded"
                name="price"
                defaultValue={product.price}
              // onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            {state.errors.price && (<p className="text-red-500">{state.errors.price}</p>)}
          </div>
          <div>
            <label className="text-white">
              Description
              <textarea
                className="text-white border-white block w-full p-2 text-black border rounded"
                name="description"
                defaultValue={product.description ?? ""}
              // onChange={(e) => setDescription(e.target.value)}
              />
            </label>
            {state.errors.descriptions && (<p className="text-red-500">{state.errors.descriptions}</p>)}
          </div>
          {/* <button
            type="submit"
            className="mt-3 block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
            // disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"} 
            Submit
          </button> */}
          <Submit />
        </form>
      </div>
    </div>
  )
}