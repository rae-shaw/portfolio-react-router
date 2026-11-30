import React from "react";

export default function Header() {
  return (
    <div className="bg-background-100 min-width-[320px] max-width-[100vw] flex w-full flex-col px-2 text-[#A7115E]">
      <header className="flex flex-col w-full">
        <nav className="flex items-center justify-end flex-1 w-full">
          <ul className="flex text-xs flex-1 w-full self-end justify-end items-center gap-1">
            <li>About</li>
            <li>Work</li>
            <li>Experiments</li>
          </ul>
        </nav>
        <div className="flex w-full flex-1 items-center justify-end color-[#8F0E50]">
          <h1 className="text-lg font-semibold py-2">Rachael L Shaw</h1>
        </div>
      </header>
    </div>
  );
}
