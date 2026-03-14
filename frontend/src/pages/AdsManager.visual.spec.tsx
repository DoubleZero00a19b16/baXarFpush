import { test, expect } from "@playwright/experimental-ct-react";
import AdsManager from "./AdsManager";

test("AdsManager visual", async ({ mount }) => {
  const component = await mount(<AdsManager />);
  await expect(component).toHaveScreenshot();
});
