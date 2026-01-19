import { useEffect, useState } from "react";
import JsBarcode from "jsbarcode";
import QRCode from "qrcode";

export type CodeKind = "code128" | "code39" | "ean13" | "qr";

type Props = {
  value: string;
  kind?: CodeKind;
  widthMm?: number;
  heightMm?: number;
  modulePx?: number;
};

export function VerticalBarcode({
  value,
  kind = "code128",
  widthMm = 12,
  heightMm = 55,
  modulePx = 2,
}: Props) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    const tmp = document.createElement("canvas");

    const generate = async () => {
      if (kind === "qr") {
        // QR cuadrado (sin margen)
        await QRCode.toCanvas(tmp, value || "-", { margin: 0, scale: 6 });
      } else {
        // Usamos strings para el formato (evita el lío de tipos)
        const formatMap: Record<Exclude<CodeKind, "qr">, string> = {
          code128: "CODE128",
          code39: "CODE39",
          ean13: "EAN13",
        };

        // EAN-13 requiere 12/13 dígitos
        let payload = value || "-";
        if (kind === "ean13") {
          const digits = (value || "").replace(/\D/g, "");
          if (digits.length !== 12 && digits.length !== 13) {
            setSrc(""); // no generamos si es inválido
            return;
          }
          payload = digits;
        }

        JsBarcode(tmp, payload, {
          format: formatMap[kind],
          displayValue: false,
          margin: 0,
          width: modulePx,
          height: 200,
          lineColor: "#000",
        } as any); // cast para evitar discrepancias de typings entre versiones
      }

      if (kind === "qr") {
        setSrc(tmp.toDataURL("image/png"));
      } else {
        // Rotamos 90° para que quede vertical
        const out = document.createElement("canvas");
        out.width = tmp.height;
        out.height = tmp.width;
        const ctx = out.getContext("2d")!;
        ctx.translate(0, out.height);
        ctx.rotate(-Math.PI / 2);
        ctx.drawImage(tmp, 0, 0);
        setSrc(out.toDataURL("image/png"));
      }
    };

    generate();
  }, [value, kind, modulePx]);

  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      className="code-img"
      style={{ width: `${widthMm}mm`, height: `${heightMm}mm`, display: "block" }}
      draggable={false}
    />
  );
}
