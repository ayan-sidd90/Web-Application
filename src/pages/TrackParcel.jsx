
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "./TrackParcel.css";

function TrackParcel() {
  const { shipments } = useContext(AppContext);

  const [trackingId, setTrackingId] = useState("");
  const [shipment, setShipment] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = (e) => {
    e.preventDefault();

    const found = shipments.find(
      (item) =>
        item.trackingId.toLowerCase() ===
        trackingId.trim().toLowerCase()
    );

    if (found) {
      setShipment(found);
      setError("");
    } else {
      setShipment(null);
      setError("Shipment not found. Please check your Tracking ID.");
    }
  };

  const history = shipment
  ? shipment.statusHistory || [
      {
        status: "Booked",
        date: shipment.date
      },
      ...(shipment.status !== "Booked"
        ? [{
            status: shipment.status,
            date: "Current Status"
          }]
        : [])
    ]
  : [];

  const steps = ["Booked", "Picked Up", "In Transit", "Delivered"];

  return (
    <div className="tracking-page">
      <div className="tracking-card">
        <h1>Track Your Parcel</h1>
        <p>Enter your tracking ID to check shipment status.</p>

        <form onSubmit={handleTrack}>
          <input
            type="text"
            placeholder="Enter Tracking ID"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            required
          />
          <button type="submit">Track Parcel</button>
        </form>

        {error && <p className="tracking-error">{error}</p>}

        {shipment && (
          <div className="tracking-result">
            <h2>Shipment Details</h2>

            <p><strong>Tracking ID:</strong> {shipment.trackingId}</p>
            <p><strong>Receiver:</strong> {shipment.receiverName}</p>
            <p><strong>Pickup:</strong> {shipment.pickupAddress}</p>
            <p><strong>Delivery:</strong> {shipment.deliveryAddress}</p>
            <p><strong>Current Status:</strong> {shipment.status}</p>
            <p><strong>Price:</strong> Rs. {shipment.price}</p>

            <h2 className="timeline-heading">Parcel Journey</h2>

            <div className="tracking-timeline">
              {steps.map((step, index) => {
                const completed = history.some(
                  (item) => item.status === step
                );

                return (
                  <div
                    className={`timeline-step ${
                      completed ? "completed" : ""
                    }`}
                    key={step}
                  >
                    <div className="timeline-dot">
                      {completed ? "✓" : index + 1}
                    </div>

                    <div>
                      <h3>{step}</h3>
                      {history
                        .filter((item) => item.status === step)
                        .map((item, i) => (
                          <p key={i}>{item.date}</p>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackParcel;
