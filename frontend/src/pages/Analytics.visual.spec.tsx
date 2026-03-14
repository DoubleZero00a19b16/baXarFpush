import { test, expect } from "@playwright/experimental-ct-react";
import Analytics from "./Analytics";

test("Analytics visual", async ({ mount }) => {
  const component = await mount(<Analytics />);
  await expect(component).toHaveScreenshot();
});
