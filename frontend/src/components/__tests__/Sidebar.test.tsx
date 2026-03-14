import { render, screen } from "@testing-library/react";
import Sidebar from "../Sidebar";
import TestProviders from "../../test/TestProviders";

describe("Sidebar", () => {
  it("renders navigation links", () => {
    render(
      <TestProviders>
        <Sidebar />
      </TestProviders>
    );
    expect(screen.getByText("Genel Bakış")).toBeInTheDocument();
    expect(screen.getByText("Robotlar")).toBeInTheDocument();
  });
});
