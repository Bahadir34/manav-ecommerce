import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { FC } from "react";
import { TbWeight } from "react-icons/tb";
import CardAction from "./card-action";
import OrganicBadge from "./organic-badge";

interface Prop {
  product: Product;
}

const Card: FC<Prop> = ({ product }) => {
   return (
    <div className="border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition overflow-hidden bg-white">
      <Link href={`/grocery/${product._id}`} className="">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            loading="eager"
            src={
              product.category === "Meyve"
                ? "/images/meyveler.jpg"
                : "/images/sebzeler.jpg"
            }
            alt={product.name}
            className="object-contain"
            fill
          />
          <OrganicBadge isOrganic={product.isOrganic} />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
            <span className="text-sm text-gray-600">{product.origin}</span>
          </div>
          <p className="flex items-center gap-1 text-xs bg-gray-200 px-2 py-1 rounded">
            <TbWeight className="" />
            {product.unit}
          </p>
        </div>
        <p className="line-clamp-2 text-sm text-gray-500 h-10 mb-3">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-2">
          <p className="text-green-700 font-bold text-xl">{product.price}₺</p>
          <CardAction groceryId={product._id} />
        </div>
      </div>
    </div>
  );
};

export default Card;
