import { render, screen } from "@testing-library/react";
import Contact from "../Contact";

describe("Contact", () => {
  it("renders contact form", () => {
    render(<Contact />);
    expect(screen.getByText("Bizimle iletişime geçin")).toBeInTheDocument();
    expect(screen.getByLabelText("Ad Soyad")).toBeInTheDocument();
  });
});
