import { dayLabels, world } from "./content";

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

// Fixed time zone so the server's locale cannot shift the date.
const date = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export const formatRupees = (amount: number) => rupees.format(amount);

// Shared by the server render and the count-up so both end on the same string.
export const formatCount = (value: number, prefix = "", suffix = "") =>
  `${prefix}${Math.round(value).toLocaleString("en-IN")}${suffix}`;

export const formatDate = (iso: string) => date.format(new Date(iso));

export const formatDay = (day: number) =>
  dayLabels[day - 1] ?? `${world.day} ${day}`;
