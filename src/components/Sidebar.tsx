import * as bootstrap from "bootstrap";

export type View = "wristband" | "history" | "settings" | "about";

type Props = {
  active: View;
  onSelect: (v: View) => void;
  onLogout: () => void;
};

/* ------- items reutilizables ------- */
function Items({ active, onSelect }: { active: View; onSelect: (v: View)=>void }) {
  const btn = (v: View, icon: string, label: string) => (
    <button
      type="button"
      onClick={() => onSelect(v)}
      className={`list-group-item list-group-item-action d-flex align-items-center ${active === v ? "active" : ""}`}
    >
      <i className={`bi ${icon} me-2`}></i>{label}
    </button>
  );
  return (
    <>
      {btn("wristband", "bi-qr-code", "Generar pulsera")}
      {btn("history",   "bi-clock-history", "Histórico de impresiones")}
      {btn("settings",  "bi-gear", "Configuraciones")}
    </>
  );
}

/* ------- offcanvas para mobile ------- */
export function SidebarOffcanvas({ active, onSelect, onLogout }: Props) {
  const close = () => {
    const el = document.getElementById("appSidebar");
    if (el) bootstrap.Offcanvas.getOrCreateInstance(el).hide();
  };
  const pick = (v: View) => { onSelect(v); close(); };

  return (
    <div className="offcanvas offcanvas-start d-lg-none" tabIndex={-1} id="appSidebar" style={{ width: 280 }}>
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">Menú</h5>
        <button className="btn-close" data-bs-dismiss="offcanvas"></button>
      </div>
      <div className="offcanvas-body p-0 d-flex flex-column">
        <div className="list-group list-group-flush">
          <Items active={active} onSelect={pick} />
        </div>
        <div className="mt-auto list-group list-group-flush border-top">
          <button onClick={() => { pick("about"); }} className="list-group-item list-group-item-action">
            <i className="bi bi-info-circle me-2"></i> About us
          </button>
          <button onClick={() => { onLogout(); close(); }} className="list-group-item list-group-item-action text-danger">
            <i className="bi bi-box-arrow-right me-2"></i> Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------- fijo para desktop ------- */
export function SidebarFixed({ active, onSelect, onLogout }: Props) {
  return (
    <aside className="app-aside d-none d-lg-block">
      <div className="card h-100 d-flex flex-column">
        <div className="card-body p-0 d-flex flex-column">
          <div className="list-group list-group-flush">
            <Items active={active} onSelect={onSelect} />
          </div>
          <div className="mt-auto list-group list-group-flush border-top">
            <button onClick={() => onSelect("about")} className="list-group-item list-group-item-action">
              <i className="bi bi-info-circle me-2"></i> About us
            </button>
            <button onClick={onLogout} className="list-group-item list-group-item-action text-danger">
              <i className="bi bi-box-arrow-right me-2"></i> Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
