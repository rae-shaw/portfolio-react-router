import React from "react";
import headshot from "../../images/headshot.jpg";

export default function Landing() {
  return (
    <div className="flex flex-col">
      <section>
        <div className="font-semibold py-4 px-1 mt-5 sm:mt-8 text-lg sm:text-3xl">
          <p>Hi! Welcome to my portfolio site!</p>
          <p className="py-1 sm:text-xl text-sm font-normal">
            I build accessible web experiences.
          </p>
        </div>
      </section>
      <div className="flex sm:flex-row flex-col">
        <section>
          <div className="sm:py-4 px-2 mt-2 sm:mt-4">
            <p className="sm:text-base text-xs">
              I'm a frontend engineer specializing in accessibility, design
              systems, and engineering architecture.
            </p>
          </div>
        </section>
        <section className="max-w-[350px]">
          <div className="py-4 px-2 mt-2 sm:mt-4">
            <img
              src={headshot}
              alt="Headshot of a woman with magenta hair smiling"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
