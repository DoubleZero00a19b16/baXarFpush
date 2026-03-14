import { render, screen } from "@testing-library/react";
import Login from "../Login";
import TestProviders from "../../test/TestProviders";

describe("Login", () => {
  it("renders login form", () => {
    render(
      <TestProviders>
        <Login />
      </TestProviders>
    );
    expect(screen.getByText("Giriş")).toBeInTheDocument();
    expect(screen.getByText("Demo Giriş Yap")).toBeInTheDocument();
  });
});
