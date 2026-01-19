import type { ChangeEvent } from "react";
import type { PatientData } from "../types";

type Props = {
  value: PatientData;
  onChange: (next: Partial<PatientData>) => void;
};

export const PatientForm = ({ value, onChange }: Props) => {
  const h = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ [name]: value });
  };

  return (
    <>
      <h2 className="h5 mb-3">Datos del paciente</h2>

      <div className="row g-3">

        <div className="col-12">
          <label className="form-label">Nombre del hospital</label>
          <input
        className="form-control"
        name="hospital"
        value={value.hospital}
        onChange={h}
        placeholder="Ej.: Hospital Central"
          />
        </div>

        <div className="col-12">
          <label className="form-label">Nombre completo</label>
          <input
        className="form-control"
        name="nombre"
        value={value.nombre}
        onChange={h}
        placeholder="Ej.: Pérez, Juan Carlos"
          />
        </div>

        <div className="col-6">
          <label className="form-label">DNI</label>
          <input
        className="form-control"
        name="dni"
        value={value.dni}
        onChange={h}
        placeholder="Ej.: 12.345.678"
          />
        </div>

        <div className="col-6">
          <label className="form-label">Fecha de nacimiento</label>
          <input
        type="date"
        className="form-control"
        name="fechaNacimiento"
        value={value.fechaNacimiento}
        onChange={h}
          />
        </div>

        <div className="col-6">
          <label className="form-label">Historia clínica</label>
          <input
        className="form-control"
        name="historiaClinica"
        value={value.historiaClinica}
        onChange={h}
        placeholder="N° HC"
          />
        </div>

        {/* <div className="col-6">
          <label className="form-label">Habitación/Cama</label>
          <input
        className="form-control"
        name="habitacion"
        value={value.habitacion}
        onChange={h}
        placeholder="Ej.: 203-B"
          />
        </div>

        <div className="col-12">
          <label className="form-label">Médico</label>
          <input
        className="form-control"
        name="medico"
        value={value.medico}
        onChange={h}
        placeholder="Ej.: Dra. Gómez"
          />
        </div> */}

        <div className="col-12">
          <label className="form-label">Alergias (opcional)</label>
          <textarea
        className="form-control"
        name="alergias"
        value={value.alergias}
        onChange={h}
        rows={2}
        placeholder="Ej.: Penicilina"
          />
        </div>

        <div className="col-12">
          <label className="form-label">Fecha/Hora (impresión)</label>
          <input
        type="datetime-local"
        className="form-control"
        name="fechaHora"
        value={value.fechaHora}
        onChange={h}
          />
        </div>
      </div>
    </>
  );
};
