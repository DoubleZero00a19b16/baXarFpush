import { Ad, AgeBucket, DemographicPoint, Robot } from "../types";

export const robots: Robot[] = [
  {
    id: "RB-101",
    name: "Baxar One",
    location: "Giriş Katı - Kuzey",
    lastSeen: "2 dk önce",
    batteryLevel: 78,
    status: "online",
    lat: 40.4093,
    lng: 49.8671
  },
  {
    id: "RB-204",
    name: "Baxar Pulse",
    location: "Food Court",
    lastSeen: "5 dk önce",
    batteryLevel: 46,
    status: "charging",
    lat: 40.4099,
    lng: 49.8682
  },
  {
    id: "RB-319",
    name: "Baxar Nova",
    location: "Sinema Katı",
    lastSeen: "1 dk önce",
    batteryLevel: 92,
    status: "online",
    lat: 40.4106,
    lng: 49.8665
  },
  {
    id: "RB-420",
    name: "Baxar Echo",
    location: "Moda Bölümü",
    lastSeen: "10 dk önce",
    batteryLevel: 18,
    status: "offline",
    lat: 40.4089,
    lng: 49.8659
  }
];

export const ads: Ad[] = [
  { id: "AD-01", title: "Yeni Sezon Moda", format: "banner", status: "active", impressions: 18240, ctr: 4.3 },
  { id: "AD-02", title: "Teknoloji Haftası", format: "video", status: "active", impressions: 12690, ctr: 5.1 },
  { id: "AD-03", title: "Gurme Lezzetler", format: "banner", status: "paused", impressions: 9020, ctr: 3.2 },
  { id: "AD-04", title: "Sinema Biletleri", format: "video", status: "active", impressions: 15410, ctr: 4.8 }
];

export const genderDistribution: DemographicPoint[] = [
  { label: "Kadın", value: 54 },
  { label: "Erkek", value: 42 },
  { label: "Bilinmiyor", value: 4 }
];

export const ageDistribution: AgeBucket[] = [
  { group: "13-17", value: 8 },
  { group: "18-24", value: 24 },
  { group: "25-34", value: 31 },
  { group: "35-44", value: 19 },
  { group: "45-54", value: 11 },
  { group: "55+", value: 7 }
];

export const heatmapPoints = [
  { lat: 40.4097, lng: 49.8678, intensity: 0.7 },
  { lat: 40.4102, lng: 49.8674, intensity: 0.9 },
  { lat: 40.4091, lng: 49.8667, intensity: 0.6 },
  { lat: 40.4105, lng: 49.8663, intensity: 0.8 }
];
