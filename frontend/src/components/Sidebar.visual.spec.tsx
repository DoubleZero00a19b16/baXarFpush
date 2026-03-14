import { test, expect } from "@playwright/experimental-ct-react";
import Sidebar from "./Sidebar";
import TestProviders from "../test/TestProviders";

test("Sidebar visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Sidebar />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
