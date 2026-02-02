import Link from "next/link";
import React, { FC } from "react";

const Hero: FC = () => {
  return (
    <div className="text-white lg:grid lg:grid-cols-2 lg:gap-5 ">
      <div className="flex flex-col justify-between  p-6 rounded-lg bg-linear-to-r from-green-600 to-green-700 ">
        <h1 className="text-2xl font-semibold">
          Organik Ürünler <br /> Uygun Fiyata
        </h1>
        <p className="my-3">
          Doğal ve orhanik ürünlerle sağlıklı besenme artık çok kolay.
        </p>
        <Link
          href={"/organics"}
          className="bg-white inline-block w-fit text-green-700 py-2 px-4 rounded-md hover:bg-green-50 transition cursor-pointer "
        >
          Organik Ürünler
        </Link>
      </div>

      <div className="max-lg:hidden flex flex-col justify-between  p-6 rounded-lg bg-linear-to-r from-orange-500 to-orange-600 ">
        <h1 className="text-2xl font-semibold capitalize">
          Taze manav ürünleri <br /> kapınıza kadar
        </h1>
        <p className="my-3">
          En taze meyve ve sebzeler elinizin altında. Sağlıklı yaşamın ilk adımı
          sizden başlıyor.
        </p>
        <Link
          href={"/organics"}
          className="bg-white inline-block w-fit text-orange-700 py-2 px-4 rounded-md hover:bg-orange-50 transition cursor-pointer "
        >
          Alışverişe Başla
        </Link>
      </div>
    </div>
  );
};

export default Hero;
