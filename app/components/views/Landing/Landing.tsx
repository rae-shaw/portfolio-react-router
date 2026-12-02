import React from "react";

// import CatStretchImg from "../../images/CatStretchImg";

export default function Landing() {
  return (
    <div>
      <div className="font-semibold py-4 px-1 mt-5 sm:mt-8 text-lg sm:text-3xl">
        <p>Hi! Welcome to my portfolio site!</p>
        <p className="py-1 sm:text-lg text-sm font-normal">
          I build accessible web experiences.
        </p>
      </div>
      <hr className="text-[#D9D9D9]" />
      <div className="py-4 px-2 mt-4 sm:mt-6">
        <p className="sm:text-base text-xs">
          I'm a frontend engineer specializing in React, accessibility, design
          systems, and engineering architecture.
        </p>
      </div>

      {/* <div>
        <CatStretchImg />
      </div> */}
    </div>
  );
}
