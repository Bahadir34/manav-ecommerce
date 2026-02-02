import React, { FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="bg-green-900 text-white p-6 text-center text-sm">
      <p>
        Manav Market  &copy; {new Date().getFullYear()} Tüm hakları saklıdır.
      </p>
    </footer>
  );
};

export default Footer;
