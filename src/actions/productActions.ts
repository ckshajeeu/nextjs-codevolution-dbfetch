"use server"

import { db } from "@/db/drizzle"
import { product } from "@/db/schema"
import { desc, eq, ilike, or } from "drizzle-orm";


export const seedData = async () => {
  const resp = await db.select().from(product).limit(1);
  console.log(resp);

  if (!resp.length) {
    await db.insert(product).values([
      { title: "Product 1", price: 500, description: "Description 1" },
      { title: "Product 2", price: 500, description: "Description 2" },
      { title: "Product 3", price: 500, description: "Description 3" },
    ]);
  }
}

export const getProducts = async (query: string = "") => {
  const resp = await db.select().from(product)
    .where(
      or(
        ilike(product.title, `%${query}%`),
        ilike(product.description, `%${query}%`)
      )
    )
    .orderBy(desc(product.id));

  // console.log(resp);
  return resp
}

export const getProduct = async (id: number) => {
  const resp = await db.select().from(product).where(eq(product.id, id));
  console.log(resp);
  return resp[0];
}

export const addProduct = async (title: string, price: number, description: string) => {
  const resp = await db.insert(product).values({
    title: title, price: price, description: description
  }).returning();

  console.log(resp);
  return resp;
}

export const updateProduct = async (
  id: number,
  title: string,
  price: number,
  description: string) => {
  const resp = await db.update(product)
    .set({ title: title, price: price, description: description })
    .where(eq(product.id, id))
    .returning();

  console.log(resp);
  return resp;
}

export const deleteProduct = async (id: number) => {
  const resp = await db.delete(product).where(eq(product.id, id))
    .returning();
  console.log(resp)
  return resp;
}
