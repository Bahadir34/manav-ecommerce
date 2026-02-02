import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { FC } from "react";
import ItemActions from "./item-actions";

interface Prop {
  item: {
    grocery: Product;
    name: string;
    price: number;
    quantity: number;
    _id: string;
  };
}
const CartItem: FC<Prop> = ({ item }) => {
  console.log(item);
  const imageUrl =
    item.grocery.category === "Meyve"
      ? "/images/meyveler.jpg"
      : "/images/sebzeler.jpg";
  return (
    <li className="flex items-center p-4 gap-4">
      <div className="overflow-hidden rounded-lg">
        <Image
          src={imageUrl}
          alt={item.grocery.name}
          width={100}
          height={100}
          className="rounded-lg"
        />
      </div>
      <div className="flex-1">
        <Link
          href={`/grocery/${item.grocery._id}`}
          className="text-lg font-semibold"
        >
          <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 transition">
            {item.grocery.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-600">
          {item.grocery.unit.substring(item.grocery.unit.indexOf(" ") + 1)}
        </p>
        <p className="text-green-600 font-medium">{item.grocery.price} TL</p>
      </div>
      <ItemActions item={item} />
    </li>
  );
};

export default CartItem;
