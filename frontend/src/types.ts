export type RobotStatus = "online" | "offline" | "charging";

export type Robot = {
  id: string;
  name: string;
  location: string;
  lastSeen: string;
  batteryLevel: number;
  status: RobotStatus;
  lat: number;
  lng: number;
};

export type Ad = {
  id: string;
  title: string;
  format: "banner" | "video";
  status: "active" | "paused";
  impressions: number;
  ctr: number;
};

export type DemographicPoint = {
  label: string;
  value: number;
};

export type AgeBucket = {
  group: string;
  value: number;
};
