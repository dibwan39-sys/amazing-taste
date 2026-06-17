import { PageTitle } from "@/components/common/PageTitle";
import { generateQrDataUrl, menuUrl } from "@/lib/qr";
import { QrView } from "./QrView";

export const metadata = {
  title: "QR Menu · رمز القائمة",
  description: "Scan to view the Amazing Taste menu.",
};

export default async function QrPage() {
  const url = menuUrl();
  const dataUrl = await generateQrDataUrl(url);

  return (
    <>
      <PageTitle titleKey="qr.title" />
      <QrView dataUrl={dataUrl} url={url} />
    </>
  );
}
