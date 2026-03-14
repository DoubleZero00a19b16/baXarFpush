import { test, expect } from "@playwright/experimental-ct-react";
import Dashboard from "./Dashboard";
import TestProviders from "../test/TestProviders";

test("Dashboard visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Dashboard />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
