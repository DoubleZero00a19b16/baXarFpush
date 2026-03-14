import { test, expect } from "@playwright/experimental-ct-react";
import Footer from "./Footer";

test("Footer visual", async ({ mount }) => {
  const component = await mount(<Footer />);
  await expect(component).toHaveScreenshot();
});
