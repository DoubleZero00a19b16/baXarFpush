import { render, screen } from "@testing-library/react";
import AdsManager from "../AdsManager";

describe("AdsManager", () => {
  it("renders ads section", () => {
    render(<AdsManager />);
    expect(screen.getByText("Ads Yönetimi")).toBeInTheDocument();
    expect(screen.getByText("Reklam Yükle")).toBeInTheDocument();
  });
});
