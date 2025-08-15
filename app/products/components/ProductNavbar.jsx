import Link from "next/link";
import React from "react";

const ProductNavbar = () => {
  return (
    <div>
      <div className="flex space-x-4">
        <Link href="/products/men">Men</Link>

        <Link href="/products/women">Women</Link>

        <Link href="/products/kids">Kids</Link>
      </div>
    </div>
  );
};

export default ProductNavbar;
