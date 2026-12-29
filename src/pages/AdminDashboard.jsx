
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { shipments, updateShipment } = useContext(AppContext);

  const handleStatusChange = (id, status) => {
    updateShipment({ id, status });
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>SwiftShip Admin Panel</h1>
        <p>Manage and monitor all shipments</p>
      </div>

      <div className="admin-summary">
        <div>
          <h3>Total Shipments</h3>
          <h2>{shipments.length}</h2>
        </div>

        <div>
          <h3>In Transit</h3>
          <h2>{shipments.filter(s => s.status === "In Transit").length}</h2>
        </div>

        <div>
          <h3>Delivered</h3>
          <h2>{shipments.filter(s => s.status === "Delivered").length}</h2>
        </div>
      </div>

      <div className="admin-table-section">
        <h2>All Shipments</h2>

        {shipments.length === 0 ? (
          <p>No shipments available yet.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Receiver</th>
                  <th>Customer</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {shipments.map(shipment => (
                  <tr key={shipment.id}>
                    <td>{shipment.trackingId}</td>
                    <td>{shipment.receiverName}</td>
                    <td>{shipment.customerName}</td>
                    <td>Rs. {shipment.price}</td>
                    <td>{shipment.status}</td>
                    <td>
                      <select
                        value={shipment.status}
                        onChange={e =>
                          handleStatusChange(
                            shipment.id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Booked">Booked</option>
                        <option value="Picked Up">Picked Up</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
