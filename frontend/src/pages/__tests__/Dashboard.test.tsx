import { render, screen } from "@testing-library/react";
import Dashboard from "../Dashboard";
import TestProviders from "../../test/TestProviders";

describe("Dashboard", () => {
  it("renders analytics blocks", () => {
    render(
      <TestProviders>
        <Dashboard />
      </TestProviders>
    );
    expect(screen.getByText("Yaş Dağılımı")).toBeInTheDocument();
    expect(screen.getByText("Header Feed")).toBeInTheDocument();
  });
});
