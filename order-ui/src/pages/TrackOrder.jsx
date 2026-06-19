import { useState } from "react";
import Navbar from "../components/Navbar";
import { getOrderById } from "../services/orderService";

function TrackOrder() {
  const [id, setId] = useState("");
  const [status, setStatus] = useState("");

  const trackOrder = async () => {
    try {
      const response = await getOrderById(id);
      setStatus(response.data.status);
    } catch (error) {
      alert("Order Not Found");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "90%",
          maxWidth: "450px",
          margin: "50px auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 0 10px lightgray",
          background: "white"
        }}
      >
        <h1
          style={{
            fontSize: "clamp(28px,5vw,45px)"
          }}
        >
          Track Order
        </h1>

        <input
          type="number"
          placeholder="Enter Order ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "20px"
          }}
        />

        <button
          onClick={trackOrder}
          style={{
            width: "100%",
            padding: "15px",
            background: "#ff6347",
            color: "white",
            border: "none",
            borderRadius: "10px"
          }}
        >
          Track Order
        </button>

        <h2
          style={{
            textAlign: "center",
            marginTop: "30px",
            color: "#ff6347"
          }}
        >
          {status}
        </h2>
      </div>
    </>
  );
}

export default TrackOrder;