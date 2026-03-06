import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [licenses, setLicenses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    priceCents: 1900,
    currency: "eur",
    type: "license",
    isActive: true,
    downloadUrl: "/uploads/demo-installer.zip"
  });

  async function loadAll() {
    const [dashboardRes, ordersRes, licensesRes] = await Promise.all([
      api.get("/admin/dashboard"),
      api.get("/admin/orders"),
      api.get("/admin/licenses")
    ]);
    setStats(dashboardRes.data);
    setOrders(ordersRes.data);
    setLicenses(licensesRes.data);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function createProduct(event) {
    event.preventDefault();
    await api.post("/admin/products", {
      ...form,
      priceCents: Number(form.priceCents)
    });
    setForm({
      name: "",
      slug: "",
      description: "",
      priceCents: 1900,
      currency: "eur",
      type: "license",
      isActive: true,
      downloadUrl: "/uploads/demo-installer.zip"
    });
  }

  async function revokeLicense(id) {
    await api.post(`/admin/licenses/${id}/revoke`);
    await loadAll();
  }

  return (
    <div className="container">
      <h2 className="section-title">Admin</h2>

      {stats && (
        <div className="grid" style={{ marginBottom: 24 }}>
          <div className="card"><h3>{stats.users}</h3><p className="muted">Utilisateurs</p></div>
          <div className="card"><h3>{stats.products}</h3><p className="muted">Produits</p></div>
          <div className="card"><h3>{stats.orders}</h3><p className="muted">Commandes</p></div>
          <div className="card"><h3>{stats.licenses}</h3><p className="muted">Licences</p></div>
        </div>
      )}

      <form className="card" onSubmit={createProduct} style={{ marginBottom: 24 }}>
        <h3>Nouveau produit</h3>
        <label>Nom</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Slug</label>
        <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        <label>Description</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <label>Prix en centimes</label>
        <input type="number" value={form.priceCents} onChange={(e) => setForm({ ...form, priceCents: e.target.value })} />
        <button>Créer</button>
      </form>

      <h3>Commandes</h3>
      <div className="table-wrap" style={{ marginBottom: 24 }}>
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Produit</th>
              <th>Statut</th>
              <th>Montant</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.user.email}</td>
                <td>{order.product.name}</td>
                <td>{order.status}</td>
                <td>{(order.amountCents / 100).toFixed(2)} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Licences</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Produit</th>
              <th>Clé masquée</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {licenses.map((license) => (
              <tr key={license.id}>
                <td>{license.user.email}</td>
                <td>{license.product.name}</td>
                <td>{license.maskedKey}</td>
                <td>{license.status}</td>
                <td>
                  {license.status === "ACTIVE" ? (
                    <button className="button secondary" onClick={() => revokeLicense(license.id)}>Révoquer</button>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
