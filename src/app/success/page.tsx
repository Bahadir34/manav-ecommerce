import Link from "next/link";
import { FC } from "react";
import { GiCheckMark } from "react-icons/gi";

interface Props {
  searchParams: Promise<{ userId: string }>;
}
const SuccessPage: FC<Props> = async ({ searchParams }) => {
  const { userId } = await searchParams;

  return (
    <div className="h-[80vh]">
      <div className="h-[50%] bg-green-500 text-white grid place-items-center">
        <div className="flex flex-col items-center gap-10">
          <GiCheckMark className="text-[70px]" />
          <p className="font-semibold text-4xl text-center">
            Ödeme Başarılı Oldu
          </p>
        </div>
      </div>
      <div className="h-[50%] p-10 mt-5 text-center text-black">
        <p className="text-lg">Siparişiniz yakında teslim edilecektir.</p>
        <p className="mt-5 mb-10 text-zinc-800">
          Detaylar için mailinizi kontrol edebilirsiniz.
        </p>
        <Link
          href={"/orders"}
          className="border shadow py-2 px-5 rounded-lg   hover:shadow-lg hover:bg-gray-100 transition"
        >
          Siparişlerim
        </Link>
        <Link
          href={"/"}
          className="block w-fit mx-auto mt-10 border shadow py-2 px-5 rounded-lg t  hover:shadow-lg hover:bg-gray-100 transition"
        >
          Ana Sayfa
        </Link>
      </div>
    </div>
  );
};

export default SuccessPage;
