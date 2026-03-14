import { test, expect } from "@playwright/experimental-ct-react";
import RobotCard from "./RobotCard";
import { robots } from "../data/mockData";

test("RobotCard visual", async ({ mount }) => {
  const component = await mount(<RobotCard robot={robots[0]} />);
  await expect(component).toHaveScreenshot();
});
