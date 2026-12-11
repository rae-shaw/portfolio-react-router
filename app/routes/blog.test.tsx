import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Blog from "./blog";

afterEach(cleanup);

describe("Blog route", () => {
  it("renders the blog placeholder copy", () => {
    render(<Blog />);

    expect(
      screen.getByText("This is a placeholder for the blog page."),
    ).toBeInTheDocument();
  });
});
