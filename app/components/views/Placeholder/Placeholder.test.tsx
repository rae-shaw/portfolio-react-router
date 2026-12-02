import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Placeholder from "./Placeholder";

afterEach(cleanup);

describe("Placeholder", () => {
  it("renders its stretching message and supplied secondary text", () => {
    render(<Placeholder SecondaryText="More details coming soon." />);

    expect(
      screen.getByText("Still stretching into this space"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("More details coming soon."),
    ).toBeInTheDocument();
  });

  it("includes the under-construction illustration", () => {
    render(<Placeholder SecondaryText="More details coming soon." />);

    expect(
      screen.getByRole("img", {
        name: /Under construction with a stretching cat/,
      }),
    ).toBeInTheDocument();
  });
});
