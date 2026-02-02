import { GetAllProductsResponse, GetProductResponse } from "@/types";

// api adresi
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// tum urunleri getir.
const getAllProdcts = async (): GetAllProductsResponse => {
  const res = await fetch(`${BASE_URL}/api/groceries`);
  return res.json();
};

const getProduct = async (id: string): GetProductResponse => {
  const res = await fetch(`${BASE_URL}/api/groceries/${id}`);
  return res.json();
};

export { getAllProdcts, getProduct };
