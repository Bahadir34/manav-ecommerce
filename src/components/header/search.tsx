"use client";

import { FC } from "react";
import { CiSearch } from "react-icons/ci";

const SearchForm: FC = () => {
  return (
    <form
      onSubmit={() => {}}
      className="flex gap-2 mx-3 py-2 px-4 rounded-full border border-zinc-300 md:w-1/2"
    >
      <input
        type="text"
        placeholder="Ürün veya kategori arayınız..."
        className="flex-1 outline-none border-none text-zinc-800"
      />
      <button type="submit" className="text-xl text-zinc-700 cursor-pointer">
        <CiSearch />
      </button>
    </form>
  );
};

export default SearchForm;
