import { render, screen } from "@testing-library/react";
import { ReactNode } from "react";
import Robots from "../Robots";
import TestProviders from "../../test/TestProviders";
import { vi } from "vitest";

vi.mock("react-leaflet", () => ({
  MapContainer: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  TileLayer: () => <div>tile</div>,
  CircleMarker: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Popup: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

describe("Robots", () => {
  it("renders robot tracking content", () => {
    render(
      <TestProviders>
        <Robots />
      </TestProviders>
    );
    expect(screen.getByText("Robot Takibi")).toBeInTheDocument();
  });
});
