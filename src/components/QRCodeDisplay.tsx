import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface Props {
  vehicleId: string;
}

const QRCodeDisplay = ({ vehicleId }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_QR_BASE_URL || window.location.origin;
    const vehicleUrl = `${baseUrl}/vehicle/${vehicleId}`;
    setUrl(vehicleUrl);

    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, vehicleUrl, {
        width: 256,
        margin: 2,
        color: { dark: "#1a1a2e", light: "#ffffff" },
      });
    }
  }, [vehicleId]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `vehicle-qr-${vehicleId}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas ref={canvasRef} className="rounded-xl border border-border shadow-sm" />
      <p className="text-xs text-muted-foreground break-all text-center max-w-[256px]">{url}</p>
      <Button variant="outline" onClick={handleDownload} className="gap-2">
        <Download className="h-4 w-4" /> Download QR Code
      </Button>
    </div>
  );
};

export default QRCodeDisplay;
