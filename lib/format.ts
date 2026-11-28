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

export const formatDate = (iso: string) => date.format(new Date(iso));
