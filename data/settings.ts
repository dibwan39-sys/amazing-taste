/** Static site settings. Edit + redeploy to change. */

export type SiteSettings = {
  currency: string;
  currencySymbol: string;
  openingHours: string;
  open: boolean;
};

export const settings: SiteSettings = {
  currency: "INR",
  currencySymbol: "₹",
  openingHours: "10:00 - 23:00",
  open: true,
};
