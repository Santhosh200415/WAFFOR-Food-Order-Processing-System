function Hero() {
  return (
    <div
      style={{
        background: "#ff6347",
        color: "white",
        textAlign: "center",
        padding: "50px 20px"
      }}
    >
      <h1
        style={{
          fontSize: "clamp(32px,7vw,60px)",
          marginTop: 0,
          marginBottom: "15px"
        }}
      >
        Order Delicious Food Online 🍕
      </h1>

      <h3
        style={{
          margin: 0,
          fontWeight: "normal"
        }}
      >
        Fresh • Fast • Delivered
      </h3>
    </div>
  );
}

export default Hero;