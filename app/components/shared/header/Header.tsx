import React from "react";
import { Link } from "react-router";

export default function Header() {
  return (
    <div className="bg-background-100 min-width-[320px] max-width-[100vw] flex w-full flex-col px-2 text-[#A7115E]">
      <header className="flex flex-col w-full">
        <nav className="flex items-center justify-center flex-1 w-full">
          <ul className="flex text-xs sm:text-sm flex-1 w-full items-center justify-center gap-1">
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/work">Work</Link>
            </li>
            <li>
              <Link to="/experiments">Experiments</Link>
            </li>
          </ul>
        </nav>
        <div className="flex w-full flex-1 items-center justify-center color-[#8F0E50]">
          <h1 className="text-3xl sm:text-5xl font-semibold sm:pt-6 pt-4 pb-2">
            <Link to="/">Rachael L Shaw</Link>
          </h1>
        </div>
      </header>
      <hr className="text-[#D9D9D9]" />
    </div>
  );
}
