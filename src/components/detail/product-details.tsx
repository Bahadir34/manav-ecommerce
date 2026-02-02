import { Product } from "@/types";
import Image from "next/image";
import React, { FC } from "react";
import OrganicBadge from "../home/organic-badge";
import { TbWeight } from "react-icons/tb";
import { MdOutlineLocalShipping } from "react-icons/md";
import { FaShoppingBasket } from "react-icons/fa";
import OrderButtons from "./order-buttons";

interface Prop {
  grocery: Product;
}
const ProductDetails: FC<Prop> = ({ grocery }) => {
  console.log(grocery);
  const imgSrc =
    grocery.category === "Meyve"
      ? "/images/meyveler.jpg"
      : "/images/sebzeler.png";

  return (
    <div className="md:flex">
      {/* Product Image */}
      <div className="relative w-full h-96 md:w-1/2">
        <Image
          src={imgSrc}
          alt={grocery.name}
          fill
          className="object-cover size-full"
        />
        <OrganicBadge isOrganic={grocery.isOrganic} />
      </div>

      {/* PRoduct Detail */}
      <div className="md:w-1/2 p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{grocery.name}</h1>
            <p className="text-gray-600">{grocery.origin}</p>
          </div>
          <div className="flex items-center gap-1 bg-gray-200 px-3 py-1 rounded-full text-gray-800">
            <TbWeight />
            <span>{grocery.unit}</span>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-3xl font-bold text-green-600">{grocery.price}₺</p>
          <p className="text-gray-400 text-sm">Fiyatlarımıza KDV dahildir</p>
        </div>
        <div className="my-6 h-px bg-gray-200" />
        <p className="text-gray-700 mb-4">{grocery.description}</p>
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-shadow-gray-700">
            <MdOutlineLocalShipping className="text-xl text-green-600" />
            <span>Şimdi sipariş verdiğinde aynı gün kargoda...</span>
          </div>
          <div className="flex items-center  gap-2 text-gray-700">
            <FaShoppingBasket className="text-xl text-green-600" />
            <p>
              Stok Durumu :{" "}
              {grocery.stock > 0 ? (
                <b>
                  {grocery.stock}{" "}
                  {grocery.unit.substring(grocery.unit.indexOf(" "))}
                </b>
              ) : (
                <b>stokta değil</b>
              )}
            </p>
          </div>
          <div className="text-gray-700 mt-4">
            <h3 className="font-semibold mb-1">Beslenme Değerleri</h3>
            <p className="">{grocery.nutritionalValue}</p>
          </div>
        </div>
        <OrderButtons grocery={grocery} />
      </div>
    </div>
  );
};

export default ProductDetails;
