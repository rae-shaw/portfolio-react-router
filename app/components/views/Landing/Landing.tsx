import React from "react";
import Header from "../../shared/header/Header";
import CatStretchImg from "../../images/CatStretchImg";

export default function Landing() {
  return (
    <div>
      <hr className="text-[#D9D9D9]" />
      <div className="font-semibold py-4 px-1">
        <p>Hi! Welcome to my portfolio site!</p>
        <p className="py-1 text-sm">I build accessible web experiences.</p>
      </div>
      <hr className="text-[#D9D9D9]" />
      <div className="py-4 px-2">
        <p className="text-sm">
          Frontend engineer specializing in React, accessibility, design
          systems, and engineering architecture.
        </p>
      </div>

      <div>
        <CatStretchImg />
      </div>
    </div>
  );
}
