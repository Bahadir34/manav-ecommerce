import Link from "next/link";
import React, { FC } from "react";

const EmptyOrders: FC = () => {
  return (
    <div className=" p-6 w-full h-screen flex flex-col items-center text-center justify-center">
      <h1 className="text-2xl">Henüz Siparişinz Yok</h1>
      <p>
        Henüz sipariş vermediniz. Sipariş oluşturmak için{" "}
        <Link
          href={"/"}
          className="text-green-600 underline hover:text-green-700 transition"
        >
          mağazamızı
        </Link>{" "}
        ziyaret edebilirsiniz
      </p>
    </div>
  );
};

export default EmptyOrders;
