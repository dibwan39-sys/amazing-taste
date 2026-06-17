import QRCode from "qrcode";

const brandColors = {
  dark: "#3f1109",
  light: "#fffaf3",
};

/** Generate a QR code as a data URL (works in the browser and on the server). */
export async function generateQrDataUrl(
  text: string,
  size = 320
): Promise<string> {
  return QRCode.toDataURL(text, {
    width: size,
    margin: 2,
    color: { dark: brandColors.dark, light: brandColors.light },
    errorCorrectionLevel: "M",
  });
}

/** The canonical URL the menu QR should point to. */
export function menuUrl(): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return `${base.replace(/\/$/, "")}/menu`;
}
