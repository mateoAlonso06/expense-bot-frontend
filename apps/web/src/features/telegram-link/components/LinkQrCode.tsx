import { useMemo } from "react";
import { encode } from "uqr";
import { cn } from "@expense-bot/ui";

export interface LinkQrCodeProps {
  /** The deep link to encode. Generated here, in the browser: the code never leaves the page. */
  value: string;
  className?: string;
}

/** QR of the deep link, for scanning with a phone camera while the panel is open on a computer. */
export function LinkQrCode({ value, className }: LinkQrCodeProps) {
  const { size, path } = useMemo(() => {
    // Medium error correction survives a glossy screen; the white padding below adds the quiet zone.
    const qr = encode(value, { ecc: "M", border: 0 });
    let d = "";
    qr.data.forEach((row, y) =>
      row.forEach((dark, x) => {
        if (dark) d += `M${x} ${y}h1v1h-1z`;
      }),
    );
    return { size: qr.size, path: d };
  }, [value]);

  return (
    <figure className={cn("m-0 flex-col items-center gap-2", className)}>
      <div className="rounded-md border border-border bg-surface-000 p-3">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="block size-32"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Código QR para abrir el bot en Telegram"
        >
          <path d={path} className="fill-ink" />
        </svg>
      </div>
      <figcaption className="max-w-40 text-center text-caption font-normal text-ink-subtle">
        Escanealo con la cámara del celular
      </figcaption>
    </figure>
  );
}
