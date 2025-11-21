"use client";
import { useRouter } from "next/navigation";

function HomePage() {
  const router = useRouter();

  const highlights = [
    { title: "Hackathon", desc: "Show your coding skills in an exciting challenge.", time: "4:00 PM" },
    { title: "Tech Workshop", desc: "Explore the latest trends in technology.", time: "11:00 AM" },
    { title: "Cultural Dance", desc: "Enjoy vibrant performances from talented students.", time: "2:00 PM" },
  ];

  const buttonStyle = {
    backgroundColor: "#17a2b8",
    padding: "12px 25px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, background 0.3s ease",
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#333",
      }}
    >
      
      <header
        style={{
          backgroundColor: "#17a2b8",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: "22px", fontWeight: "700" }}>
          <div
            style={{
              width: "35px",
              height: "35px",
              backgroundColor: "white",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#17a2b8",
              marginRight: "10px",
            }}
          >
            🎓
          </div>
          FestFlow
        </div>

        <button
          style={{
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "10px 18px",
            fontWeight: "600",
            cursor: "pointer",
          }}
          onClick={() => router.push("/profile")}
        >
          My Profile 👤
        </button>
      </header>

      <section
        style={{
          textAlign: "center",
          padding: "70px 20px 50px",
          backgroundColor: "white",
          borderBottom: "1px solid #ddd",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "700",
            marginBottom: "15px",
            color: "#222",
          }}
        >
          Welcome to FestFlow 🎉
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#555",
            maxWidth: "650px",
            margin: "0 auto 30px",
            lineHeight: "1.6",
          }}
        >
          Discover exciting events, connect with friends, and experience the fun
          of your campus fest — all in one place.
        </p>

        <button
          onClick={() => router.push("/list")}
          style={{
            ...buttonStyle,
            backgroundColor: "#28a745",
          }}
        >
          Explore Events
        </button>
      </section>

      <section
        style={{
          maxWidth: "950px",
          margin: "60px auto",
          padding: "0 20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "30px", marginBottom: "25px", color: "#222" }}>
          Highlights 🌟
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                borderRadius: "10px",
                padding: "25px",
                border: "1px solid #e0e0e0",
                width: "280px",
                textAlign: "left",
                transition: "transform 0.2s ease",
                cursor: "pointer",
              }}
              onClick={() => router.push("/event")}
             
            >
              <h3 style={{ color: "#17a2b8", fontSize: "20px", marginBottom: "8px" }}>
                {item.title}
              </h3>
              <p style={{ color: "#555", fontSize: "15px", marginBottom: "8px" }}>{item.desc}</p>
              <p style={{ color: "#777", fontSize: "14px" }}>🕒 {item.time}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;