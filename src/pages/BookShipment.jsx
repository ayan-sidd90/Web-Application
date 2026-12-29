
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./BookShipment.css";

function BookShipment() {
  const { currentUser, addShipment } = useContext(AppContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    receiverName: "",
    receiverPhone: "",
    pickupAddress: "",
    deliveryAddress: "",
    weight: ""
  });

  const [success, setSuccess] = useState("");

  const price = form.weight
    ? Math.max(150, Number(form.weight) * 100)
    : 0;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trackingId =
      "SW" + Date.now().toString().slice(-8);

    const newShipment = {
      id: Date.now(),
      trackingId,
      customerId: currentUser.id,
      customerName: currentUser.name,
      ...form,
      weight: Number(form.weight),
      price,
      status: "Booked",
      date: new Date().toLocaleDateString()
    };

    addShipment(newShipment);
    setSuccess("Shipment booked successfully! Tracking ID: " + trackingId);

    setTimeout(() => {
      navigate("/dashboard");
    }, 2500);
  };

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Book a Shipment</h1>
        <p>Enter your parcel details below.</p>

        {success && (
          <div className="booking-success">{success}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Receiver Name</label>
          <input
            name="receiverName"
            value={form.receiverName}
            onChange={handleChange}
            placeholder="Enter receiver name"
            required
          />

          <label>Receiver Phone</label>
          <input
            name="receiverPhone"
            type="tel"
            value={form.receiverPhone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

          <label>Pickup Address</label>
          <textarea
            name="pickupAddress"
            value={form.pickupAddress}
            onChange={handleChange}
            placeholder="Enter pickup address"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="deliveryAddress"
            value={form.deliveryAddress}
            onChange={handleChange}
            placeholder="Enter delivery address"
            required
          />

          <label>Parcel Weight (KG)</label>
          <input
            name="weight"
            type="number"
            min="0.1"
            step="0.1"
            value={form.weight}
            onChange={handleChange}
            placeholder="Enter weight in KG"
            required
          />

          <div className="price-box">
            <span>Estimated Shipping Price</span>
            <h2>Rs. {price}</h2>
          </div>

          <button type="submit">Book Shipment</button>
        </form>
      </div>
    </div>
  );
}

export default BookShipment;
