"use client";
import { useParams } from "next/navigation";
import React from "react";

const page = () => {
  const params = useParams();
  console.log(params);
  return (
    <div>
      <p>Product Details for {params.product}</p>
    </div>
  );
};

export default page;
