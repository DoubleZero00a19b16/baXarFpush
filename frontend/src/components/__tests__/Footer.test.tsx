import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

describe("Footer", () => {
  it("renders contact details", () => {
    render(<Footer />);
    expect(screen.getByText("info@baxar.az | +994 XX XXX XX XX")).toBeInTheDocument();
    expect(screen.getByText("Privacy Policy")).toBeInTheDocument();
  });
});
