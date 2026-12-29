
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const { currentUser, logout, shipments } = useContext(AppContext);
  const navigate = useNavigate();

  const myShipments = shipments.filter(
    (shipment) => shipment.customerId === currentUser.id
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Swift<span>Ship.</span></h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h2>Welcome, {currentUser?.name}!</h2>
        <p>Manage and track all your shipments in one place.</p>

        <button
          className="book-shipment-btn"
          onClick={() => navigate("/book-shipment")}
        >
          + Book New Shipment
        </button>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Shipments</h3>
            <h2>{myShipments.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>In Transit</h3>
            <h2>
              {myShipments.filter((s) => s.status === "In Transit").length}
            </h2>
          </div>

          <div className="dashboard-card">
            <h3>Delivered</h3>
            <h2>
              {myShipments.filter((s) => s.status === "Delivered").length}
            </h2>
          </div>
        </div>

        <h2>My Recent Shipments</h2>

        {myShipments.length === 0 ? (
          <p>No shipments booked yet.</p>
        ) : (
          myShipments.map((shipment) => (
            <div className="dashboard-card" key={shipment.id}>
              <h3>{shipment.receiverName}</h3>
              <p>Tracking ID: {shipment.trackingId}</p>
              <p>Status: {shipment.status}</p>
              <p>Price: Rs. {shipment.price}</p>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default Dashboard;
