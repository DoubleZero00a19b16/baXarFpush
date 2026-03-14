import { test, expect } from "@playwright/experimental-ct-react";
import Contact from "./Contact";

test("Contact visual", async ({ mount }) => {
  const component = await mount(<Contact />);
  await expect(component).toHaveScreenshot();
});
