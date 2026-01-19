import type { CodeKind } from "../components/VerticalBarcode";

export type AppSettings = {
  kind: CodeKind;
  bcWidthMm: number;
  bcHeightMm: number;
  qrSizeMm: number;
  modulePx: number;
};

type Props = {
  value: AppSettings;
  onChange: (next: Partial<AppSettings>) => void;
};

export default function Settings({ value, onChange }: Props) {
  const isQR = value.kind === "qr";

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h6 mb-3">Configuraciones</h2>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label className="form-label">Tipo de símbolo</label>
            <select
              className="form-select"
              value={value.kind}
              onChange={(e) => onChange({ kind: e.target.value as any })}
            >
              <option value="code128">Code 128</option>
              <option value="code39">Code 39</option>
              <option value="ean13">EAN-13</option>
              <option value="qr">QR</option>
            </select>
            <div className="form-text">
              Para EAN-13 el valor debe ser 12/13 dígitos.
            </div>
          </div>

          {!isQR ? (
            <>
              <div className="col-6 col-md-3">
                <label className="form-label">Ancho (mm)</label>
                <input type="number" className="form-control" min={8} max={18}
                  value={value.bcWidthMm}
                  onChange={(e) => onChange({ bcWidthMm: Number(e.target.value) })}/>
              </div>
              <div className="col-6 col-md-3">
                <label className="form-label">Alto (mm)</label>
                <input type="number" className="form-control" min={30} max={80}
                  value={value.bcHeightMm}
                  onChange={(e) => onChange({ bcHeightMm: Number(e.target.value) })}/>
              </div>
              <div className="col-6 col-md-3">
                <label className="form-label">Módulo (px)</label>
                <input type="number" className="form-control" min={1} max={4}
                  value={value.modulePx}
                  onChange={(e) => onChange({ modulePx: Number(e.target.value) })}/>
              </div>
            </>
          ) : (
            <div className="col-6 col-md-3">
              <label className="form-label">Tamaño QR (mm)</label>
              <input type="number" className="form-control" min={12} max={20}
                value={value.qrSizeMm}
                onChange={(e) => onChange({ qrSizeMm: Number(e.target.value) })}/>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
