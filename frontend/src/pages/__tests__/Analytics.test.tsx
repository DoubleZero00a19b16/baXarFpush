import { render, screen } from "@testing-library/react";
import Analytics from "../Analytics";

describe("Analytics", () => {
  it("renders analytics page", () => {
    render(<Analytics />);
    expect(screen.getByText("Analytics")).toBeInTheDocument();
    expect(screen.getByText("Öneriler")).toBeInTheDocument();
  });
});
