import { test, expect } from "@playwright/experimental-ct-react";
import Robots from "./Robots";
import TestProviders from "../test/TestProviders";

test("Robots visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Robots />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
