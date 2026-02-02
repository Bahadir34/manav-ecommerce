import ProductDetails from "@/components/detail/product-details";
import ProductInfo from "@/components/detail/product-info";
import { getProduct } from "@/service/product-service";
import Link from "next/link";
import React, { FC } from "react";
import { FaArrowLeft } from "react-icons/fa";

interface Prop {
  params: Promise<{ id: string }>;
}

const GroceryPage: FC<Prop> = async ({ params }) => {
  const { id } = await params;

  const { grocery } = await getProduct(id);

 
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href={"/"}
          className="flex items-center gap-2 text-green-600 hover:underline"
        >
          <FaArrowLeft />
          Ana Sayfaya Dön
        </Link>
      </div>

      <div>
        <ProductDetails grocery={grocery} />
        <ProductInfo grocery={grocery} />
      </div>
    </div>
  );
};

export default GroceryPage;
