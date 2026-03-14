import { render, screen } from "@testing-library/react";
import RobotCard from "../RobotCard";
import { robots } from "../../data/mockData";

describe("RobotCard", () => {
  it("renders robot details", () => {
    render(<RobotCard robot={robots[0]} />);
    expect(screen.getByText(robots[0].name)).toBeInTheDocument();
    expect(screen.getByText(robots[0].location)).toBeInTheDocument();
  });
});
