import { test, expect } from "@playwright/experimental-ct-react";
import Home from "./Home";
import TestProviders from "../test/TestProviders";

test("Home visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Home />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
