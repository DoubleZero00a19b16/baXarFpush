import { test, expect } from "@playwright/experimental-ct-react";
import Heatmap from "./Heatmap";
import { heatmapPoints } from "../data/mockData";

test("Heatmap visual", async ({ mount }) => {
  const component = await mount(<Heatmap points={heatmapPoints} />);
  await expect(component).toHaveScreenshot();
});
