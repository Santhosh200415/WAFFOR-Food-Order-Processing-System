import { useState } from "react";
import Navbar from "../components/Navbar";
import { createOrder } from "../services/orderService";

function PlaceOrder() {
  const [customerName, setCustomerName] = useState("");
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");

  const handleOrder = async () => {
    try {
      const response = await createOrder({
        customerName,
        item,
        amount: Number(amount),
      });

      alert(
        "Order Created Successfully\nOrder ID : " +
          response.data.id
      );

      setCustomerName("");
      setItem("");
      setAmount("");
    } catch (error) {
      console.error(error);
      alert("Failed to create order");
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
          Place Order
        </h1>

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <input
          type="text"
          placeholder="Food Item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "20px",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={handleOrder}
          style={{
            width: "100%",
            background: "#ff6347",
            color: "white",
            border: "none",
            padding: "15px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px"
          }}
        >
          Place Order
        </button>
      </div>
    </>
  );
}

export default PlaceOrder;