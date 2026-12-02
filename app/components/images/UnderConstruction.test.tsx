import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import UnderConstruction from "./UnderConstruction";

afterEach(cleanup);

describe("UnderConstruction", () => {
  it("renders an accessible illustration with a description", () => {
    render(<UnderConstruction />);

    const illustration = screen.getByRole("img", {
      name: /Under construction with a stretching cat/,
    });

    expect(illustration).toBeInTheDocument();
    expect(illustration).toHaveAttribute("viewBox", "0 0 700 613");
    expect(
      screen.getByText(
        "Blue triangular warning sign with a black silhouette of a cat stretching inside.",
      ),
    ).toBeInTheDocument();
  });
});
