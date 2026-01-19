import { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

import { PatientForm } from "./components/PatientForm";
import { WristbandPreview } from "./components/WristbandPreview";
import type { PatientData } from "./types";
import { SidebarFixed, SidebarOffcanvas } from "./components/Sidebar";
import type { View } from "./components/Sidebar";
import type { AppSettings } from "./views/Settings";
import Settings from "./views/Settings";
import About from "./views/About";
import History from "./views/History";
import type { HistoryItem } from "./views/History";

import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";

const nowLocalISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

// ======================
// Exportar Histórico a CSV (abre bien en Excel)
// ======================
function exportHistoryToCSV(items: HistoryItem[]) {
  const headers = ["Fecha", "Paciente", "DNI", "Tipo", "Valor"];

  const escapeCSV = (val: string) => {
    if (val == null) return "";
    const needsQuotes = /[",\n;\t]/.test(val);
    const safe = val.replace(/"/g, '""');
    return needsQuotes ? `"${safe}"` : safe;
  };

  const rows = items.map((r) => [r.fecha, r.paciente, r.dni, r.tipo, r.valor]);

  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCSV).join(","))
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });

  const pad = (n: number) => String(n).padStart(2, "0");
  const d = new Date();
  const filename = `historico_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(
    d.getDate()
  )}_${pad(d.getHours())}${pad(d.getMinutes())}.csv`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [view, setView] = useState<View>("wristband");
  const [data, setData] = useState<PatientData>({
    nombre: "",
    dni: "",
    fechaNacimiento: "",
    historiaClinica: "",
    alergias: "",
    habitacion: "",
    medico: "",
    fechaHora: nowLocalISO(),
    hospital: ""
  });
  const handleChange = (next: Partial<PatientData>) =>
    setData((p) => ({ ...p, ...next }));

  // Settings actuales (para código/QR)
  const [settings, setSettings] = useState<AppSettings>({
    kind: "code128",
    bcWidthMm: 12,
    bcHeightMm: 55,
    qrSizeMm: 18,
    modulePx: 2,
  });

  // Mock de histórico (10 filas) con hospitales de Mendoza, Argentina
  const [history] = useState<HistoryItem[]>([
    {
      id: "1",
      fecha: "2025-08-18 10:05",
      paciente: "Mendoza, Juliana",
      dni: "45.987.123",
      tipo: "CODE128",
      valor: "DNI 45987123 FN 12-04-1991",
      hospital: "Hospital Central"
    },
    {
      id: "2",
      fecha: "2025-08-18 09:58",
      paciente: "Esquibel, Exequiel",
      dni: "43.894.722",
      tipo: "QR",
      valor: "DNI 43894722 FN 10-05-2001",
      hospital: "Hospital Notti"
    },
    {
      id: "3",
      fecha: "2025-08-17 18:21",
      paciente: "Pérez, Ana",
      dni: "32.118.900",
      tipo: "CODE39",
      valor: "DNI 32118900 FN 03-03-1988",
      hospital: "Hospital Español"
    },
    {
      id: "4",
      fecha: "2025-08-17 17:10",
      paciente: "Gómez, Diego",
      dni: "28.456.777",
      tipo: "EAN13",
      valor: "2012345678901",
      hospital: "Hospital Lagomaggiore"
    },
    {
      id: "5",
      fecha: "2025-08-17 12:44",
      paciente: "López, Carla",
      dni: "39.765.432",
      tipo: "CODE128",
      valor: "DNI 39765432 FN 22-09-1992",
      hospital: "Hospital Rawson"
    },
    {
      id: "6",
      fecha: "2025-08-16 20:05",
      paciente: "Rivas, Martín",
      dni: "36.332.110",
      tipo: "CODE128",
      valor: "DNI 36332110 FN 14-01-1990",
      hospital: "Hospital Heller"
    },
    {
      id: "7",
      fecha: "2025-08-16 09:37",
      paciente: "Soto, Camila",
      dni: "41.222.333",
      tipo: "QR",
      valor: "DNI 41222333 FN 05-07-1995",
      hospital: "Hospital Central"
    },
    {
      id: "8",
      fecha: "2025-08-15 22:08",
      paciente: "Suárez, Pablo",
      dni: "30.111.999",
      tipo: "CODE39",
      valor: "DNI 30111999 FN 29-11-1987",
      hospital: "Hospital Notti"
    },
    {
      id: "9",
      fecha: "2025-08-15 19:55",
      paciente: "Ibarra, Flor",
      dni: "27.456.120",
      tipo: "EAN13",
      valor: "7791234567890",
      hospital: "Hospital Español"
    },
    {
      id: "10",
      fecha: "2025-08-15 11:22",
      paciente: "Noriega, Tomás",
      dni: "44.000.555",
      tipo: "CODE128",
      valor: "DNI 44000555 FN 10-10-1999",
      hospital: "Hospital Lagomaggiore"
    },
  ]);

  const handleExportHistory = () => exportHistoryToCSV(history);

  const onLogout = () => {
    alert("Sesión cerrada.");
    // si tuvieras auth real: localStorage.removeItem('token'); location.href = '/login';
  };

  const printRef = useRef<HTMLDivElement>(null);

//   const pageStyle = `
//     @page { margin: 0; }

// @media print {
//   /* ver tal cual */
//   body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

//   /* ocultar todo menos el host imprimible */
//   body * { visibility: hidden !important; }
//   .print-host, .print-host * { visibility: visible !important; }

//   /* lienzo a página completa (A4). Si usás Letter, igual funciona */
//   .print-host {
//     width: 210mm;            /* A4 ancho */
//     height: 297mm;           /* A4 alto  */
//     margin: 0;
//     page-break-inside: avoid;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     background: #fff;
//   }

//   /* ⬅️ Rotamos SOLO el wrapper para poner la banda vertical */
//   .print-rotator {
//     transform-origin: center center !important;
//     /* 30 cm > 29.7 cm => un pelín de escala para que entre en A4 */
//     transform: rotate(90deg) scale(0.985) !important;
//   }

//   /* La banda queda con SUS medidas reales y SIN rotación extra */
//   #band-print {
//     width: 30cm !important;
//     height: 2cm !important;
//     background: #fff !important;
//     box-shadow: none !important;
//   }

//   .no-print { display: none !important; }
// }

//   `;

  // ✅ API v3: contentRef + (opcional) pageStyle
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    pageStyle: "",
  });

  const isQR = settings.kind === "qr";
  const symW = isQR ? settings.qrSizeMm : settings.bcWidthMm;
  const symH = isQR ? settings.qrSizeMm : settings.bcHeightMm;

  return (
    <div className="container-fluid app-wrap">
      {/* Topbar */}
      <div className="topbar d-flex align-items-center justify-content-between mt-1 mb-3">
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-outline-secondary d-lg-none"
            data-bs-toggle="offcanvas"
            data-bs-target="#appSidebar"
          >
            <i className="bi bi-list"></i>
          </button>
          <h1 className="h5 m-0">
            {view === "wristband" && "Pulsera de paciente (Vista preliminar)"}
            {view === "history" && "Histórico de impresiones"}
            {view === "settings" && "Configuraciones"}
            {view === "about" && "About us"}
          </h1>
        </div>

        {/* Acciones contextuales */}
        <div className="d-flex align-items-center gap-2">
          {view === "wristband" && (
            <button onClick={handlePrint} className="btn btn-primary">
              <i className="bi bi-printer me-1" /> Imprimir
            </button>
          )}

          {view === "history" && (
            <button
              onClick={handleExportHistory}
              className="btn btn-success"
              title="Exportar histórico a Excel (CSV)"
            >
              <i className="bi bi-file-earmark-excel me-1"></i> Exportar a Excel
            </button>
          )}
        </div>
      </div>

      {/* Shell */}
      <div className="app-shell">
        <SidebarFixed active={view} onSelect={setView} onLogout={onLogout} />
        <div className="app-main">
          {view === "wristband" && (
            <div className="row g-3 align-items-stretch">
              <div className="col-12 col-lg-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h2 className="h6 mb-3">Datos del paciente</h2>
                    <PatientForm value={data} onChange={handleChange} />
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-6">
                <div className="card h-100 shadow-sm preview-card">
                  <div className="card-body">
                    <h2 className="h6 mb-3">
                      Vista preliminar {" "}
                      <span className="badge text-bg-secondary ms-1">
                        Vista
                      </span>
                    </h2>

                    <div className="preview-stage">
                      {/* ⬇️ el ref apunta al contenedor imprimible dentro de WristbandPreview */}
                      <WristbandPreview
                        ref={printRef}
                        data={data}
                        settings={{
                          kind: settings.kind,
                          wMm: symW,
                          hMm: symH,
                          modulePx: settings.modulePx,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === "history" && <History items={history} />}
          {view === "settings" && (
            <Settings
              value={settings}
              onChange={(n) => setSettings((s) => ({ ...s, ...n }))}
            />
          )}
          {view === "about" && <About />}
        </div>
      </div>

      {/* Offcanvas para mobile */}
      <SidebarOffcanvas active={view} onSelect={setView} onLogout={onLogout} />
    </div>
  );
}

/* ============================
   Alternativa pageStyle 30×2 cm real (por si tu impresora admite tamaño personalizado)
   - Reemplazá la constante pageStyle por esto si querés horizontal 30×2 cm.
================================
const pageStyle = `
  @page { size: 30cm 2cm; margin: 0; }
  @media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    body * { visibility: hidden !important; }
    #band-print, #band-print * { visibility: visible !important; }
    #band-print {
      position: fixed !important;
      inset: 0 !important;
      margin: auto !important;
      width: 30cm !important;
      height: 2cm !important;
      background: #fff !important;
      page-break-inside: avoid !important;
    }
    .no-print { display: none !important; }
  }
`;
*/
