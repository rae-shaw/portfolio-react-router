import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import CatStretchImg from "./CatStretchImg";

afterEach(cleanup);

describe("CatStretchImg", () => {
  it("renders the stretching cat illustration", () => {
    render(<CatStretchImg />);

    const illustration = screen.getByRole("img");

    expect(illustration).toBeInTheDocument();
    expect(illustration).toHaveAttribute("viewBox", "0 0 700 613");
    expect(illustration.querySelector("#stretching-cat")).toBeInTheDocument();
  });
});
