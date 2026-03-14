import { render, screen } from "@testing-library/react";
import Header from "../Header";
import TestProviders from "../../test/TestProviders";

describe("Header", () => {
  it("renders navigation and search", () => {
    render(
      <TestProviders>
        <Header />
      </TestProviders>
    );

    expect(screen.getByLabelText("Hızlı arama")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText(/Robots online/)).toBeInTheDocument();
  });
});
