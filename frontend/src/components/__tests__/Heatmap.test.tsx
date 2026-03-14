import { render, screen } from "@testing-library/react";
import { ReactNode } from "react";
import { heatmapPoints } from "../../data/mockData";
import Heatmap from "../Heatmap";
import { vi } from "vitest";

vi.mock("react-leaflet", () => ({
  MapContainer: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  TileLayer: () => <div>tile</div>,
  CircleMarker: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Popup: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

describe("Heatmap", () => {
  it("renders heatmap markers", () => {
    render(<Heatmap points={heatmapPoints} />);
    expect(screen.getAllByText(/Yoğunluk/).length).toBeGreaterThan(0);
  });
});
