import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div
        style={{
          background: "#f8f8f8",
          minHeight: "100vh",
          padding: "40px"
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#ff6347",
            fontSize: "55px",
            marginBottom: "50px"
          }}
        >
          📊 WAFFOR Dashboard
        </h1>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px"
          }}
        >
          {[
            ["📦", "Total Orders", "150"],
            ["🚚", "Delivered", "120"],
            ["👨‍🍳", "Preparing", "20"],
            ["💰", "Revenue", "₹45K"]
          ].map((card) => (
            <div
              key={card[1]}
              style={{
                background: "white",
                borderRadius: "25px",
                padding: "40px",
                boxShadow: "0 5px 20px rgba(0,0,0,.08)",
                textAlign: "center"
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "#fff3ef",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "auto",
                  fontSize: "35px"
                }}
              >
                {card[0]}
              </div>

              <h2
                style={{
                  color: "#555",
                  marginTop: "20px"
                }}
              >
                {card[1]}
              </h2>

              <h1
                style={{
                  color: "#ff6347",
                  fontSize: "50px"
                }}
              >
                {card[2]}
              </h1>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "25px",
            marginTop: "40px"
          }}
        >
          {/* Recent Activity */}
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "25px",
              boxShadow: "0 5px 20px rgba(0,0,0,.08)"
            }}
          >
            <h2 style={{ color: "#ff6347" }}>
              🔥 Recent Activity
            </h2>

            <hr />

            <p>✅ Order #105 delivered successfully</p>
            <p>🍔 Burger order placed by Rahul</p>
            <p>🍕 Pizza order preparing</p>
            <p>🚚 Rider assigned for Order #98</p>
            <p>⭐ New 5-star review received</p>
          </div>

          {/* Top Selling */}
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "25px",
              boxShadow: "0 5px 20px rgba(0,0,0,.08)"
            }}
          >
            <h2 style={{ color: "#ff6347" }}>
              🍕 Top Items
            </h2>

            <hr />

            <h3>🥇 Pizza</h3>
            <h3>🥈 Burger</h3>
            <h3>🥉 Waffles</h3>

            <br />

            <h2 style={{ color: "#ff6347" }}>
              ⭐ Rating
            </h2>

            <h1
              style={{
                color: "#444",
                fontSize: "50px"
              }}
            >
              4.9
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;