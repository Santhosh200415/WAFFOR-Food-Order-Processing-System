function FoodCard({ name, price }) {
  return (
    <div
      style={{
        background: "white",
        width: "100%",
        maxWidth: "250px",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 0 10px lightgray",
        textAlign: "center",
        margin: "auto"
      }}
    >
      <h2>{name}</h2>

      <h3>₹{price}</h3>

      <button
        style={{
          background: "#ff6347",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default FoodCard;