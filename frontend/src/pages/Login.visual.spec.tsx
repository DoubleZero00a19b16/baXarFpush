import { test, expect } from "@playwright/experimental-ct-react";
import Login from "./Login";
import TestProviders from "../test/TestProviders";

test("Login visual", async ({ mount }) => {
  const component = await mount(
    <TestProviders>
      <Login />
    </TestProviders>
  );
  await expect(component).toHaveScreenshot();
});
