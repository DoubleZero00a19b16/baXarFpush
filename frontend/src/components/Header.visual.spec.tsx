import { test, expect } from "@playwright/experimental-ct-react";
import Header from "./Header";
import TestProviders from "../test/TestProviders";

test("Header visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Header />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
