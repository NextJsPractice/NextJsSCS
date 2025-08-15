import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div>
        <h1>Navbar</h1>
      </div>
      <div>
        <ul className="flex   space-x-4 ">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
            <Link href="/contact">Contact</Link>
        </ul>
      </div>
      <div>
        <button>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
