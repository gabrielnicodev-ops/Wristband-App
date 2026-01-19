import { forwardRef } from "react";
import type { PatientData } from "../types";
import { VerticalBarcode } from "./VerticalBarcode";
import type { CodeKind } from "./VerticalBarcode";

type Settings = { kind: CodeKind; wMm: number; hMm: number; modulePx: number };
type Props = { data: PatientData; settings: Settings };

export const WristbandPreview = forwardRef<HTMLDivElement, Props>(
  ({ data, settings }, ref) => {
    const hospital = data.hospital || "HOSPITAL";
    const nombre = data.nombre || "PACIENTE";
    const dni = data.dni || "DNI";
    const fnac = data.fechaNacimiento || "NAC";
    const hc = data.historiaClinica || "HC";
    // const hab = data.habitacion || "HAB";
    // const med = data.medico || "MED";
    const alerg = data.alergias?.trim();
    const fimp = data.fechaHora || "";
    const hasAllergy = Boolean(alerg);

    const fechaLegible = fnac?.includes("-")
      ? fnac.split("-").reverse().join("-")
      : fnac;
    const codeValue = `DNI ${dni} FN ${fechaLegible}`;

    return (
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex align-items-center justify-content-between">
            <h2 className="h6 mb-3 mx-2">Vista preliminar </h2>
            <span className="badge text-bg-secondary no-print">Vista</span>
          </div>

          <div className="preview-stage">
            {/* ⬇️ el ref apunta al contenedor imprimible */}
            <div ref={ref} className="print-host">
              <div
                id="band-print"
                className={`band print-area layout-bl ${
                  hasAllergy ? "has-allergy" : ""
                }`}
              >
                {/* Barcode/QR abajo-izquierda */}
                <div
                  className="barcode-block px-1"
                  data-wmm={settings.wMm}
                  data-hmm={settings.hMm}
                  style={{
                    ["--bw" as any]: `${settings.wMm}mm`,
                    ["--bh" as any]: `${settings.hMm}mm`,
                  }}
                >
                  <VerticalBarcode
                    value={codeValue}
                    kind={settings.kind}
                    widthMm={settings.wMm}
                    heightMm={settings.hMm}
                    modulePx={settings.modulePx}
                  />
                </div>

                {/* Texto rotado 90° */}
                <div className="vertical-text mx-1">
                    <span className="hospital small">{hospital.toUpperCase()}</span>
                  <span className="name">{nombre.toUpperCase()}</span>
                  <span className="kv">
                    <strong>DNI&nbsp;</strong>
                    {dni}
                  </span>
                  <span className="kv">
                    <strong>HC&nbsp;</strong>
                    {hc}
                  </span>
                  {/* <span className="kv">
                    <strong>NAC&nbsp;</strong>
                    {fechaLegible}
                  </span> */}
                  {/* <span className="kv">
                    <strong>HAB&nbsp;</strong>
                    {hab}
                  </span>
                  <span className="kv">
                    <strong>DR&nbsp;</strong>
                    {med}
                  </span>
                  {hasAllergy && (
                    <span className="kv">
                      <strong>ALERG:&nbsp;</strong>
                      {alerg}
                    </span>
                  )} */}
                  <span className="kv small">{fimp}</span>
                </div>

                <div className="perfs perf-top" aria-hidden="true" />
                <div className="perfs perf-bottom" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

WristbandPreview.displayName = "WristbandPreview";
