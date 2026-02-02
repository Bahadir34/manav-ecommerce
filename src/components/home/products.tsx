import { getAllProdcts } from "@/service/product-service";
import { Product } from "@/types";
import React, { FC } from "react";
import Card from "./card";

const Products: FC = async () => {
  const { groceries } = await getAllProdcts();
 
  const products = groceries.reduce<Record<string, Product[]>>((obj, item) => {
    const category = item.category;
    if (!obj[category]) {
      obj[category] = [];
    } else {
      obj[category].push(item);
    }

    return obj;
  }, {});

  const listingObj = Object.entries(products);

  return (
    <div className="flex flex-col gap-10">
      {listingObj.map(([category, products]) => (
        <div key={category}>
          <h2 className="text-2xl font-bold mb-5">{category}</h2>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <Card key={product._id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
