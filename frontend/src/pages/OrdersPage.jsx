import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/me").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="container">
      <h2 className="section-title">Mes commandes</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Produit</th>
              <th>Statut</th>
              <th>Montant</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.product.name}</td>
                <td>{order.status}</td>
                <td>{(order.amountCents / 100).toFixed(2)} €</td>
                <td>{new Date(order.createdAt).toLocaleString("fr-FR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
