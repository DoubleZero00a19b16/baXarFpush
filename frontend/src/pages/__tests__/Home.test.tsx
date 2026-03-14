import { render, screen } from "@testing-library/react";
import Home from "../Home";
import TestProviders from "../../test/TestProviders";

describe("Home", () => {
  it("renders hero section", () => {
    render(
      <TestProviders>
        <Home />
      </TestProviders>
    );
    expect(screen.getByText(/Baxar/i)).toBeInTheDocument();
    expect(screen.getByText("Dashboard'u Gör")).toBeInTheDocument();
  });
});
