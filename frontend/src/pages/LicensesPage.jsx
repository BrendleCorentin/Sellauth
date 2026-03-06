import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function LicensesPage() {
  const [licenses, setLicenses] = useState([]);

  useEffect(() => {
    api.get("/licenses/me").then((res) => setLicenses(res.data));
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">Mes licences</h2>
      <div className="grid">
        {licenses.map((license) => (
          <div className="card" key={license.id}>
            <span className="badge">{license.status}</span>
            <h3>{license.product.name}</h3>
            <p>Clé: <strong>{license.maskedKey}</strong></p>
            <p className="muted">Activations: {license.activationCount}</p>
            {license.product.downloadUrl && (
              <a className="button" href={license.product.downloadUrl} target="_blank" rel="noreferrer">
                Télécharger
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
