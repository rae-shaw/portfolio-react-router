import React from "react";
import Header from "../../shared/header/Header";
import CatStretchImg from "../../images/CatStretchImg";

export default function Landing() {
  return (
    <div className="flex flex-col p-4 max-w-[43.75rem] justify-self-center">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-1">
        <div className="text-[#373636]">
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
        </div>
        <div>
          <CatStretchImg />
        </div>
      </main>
    </div>
  );
}
