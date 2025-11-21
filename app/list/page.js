"use client";
import { useRouter } from "next/navigation";

export default function EventListPage() {
  const router = useRouter();

  const events = [
    {
      name: "Hackathon",
      desc: "Show off your coding skills in this thrilling team competition.",
      time: "4:00 PM",
      location: "Innovation Lab",
    },
    {
      name: "Tech Workshop",
      desc: "Dive into new technologies and hands-on learning.",
      time: "11:00 AM",
      location: "Seminar Hall 2",
    },
    {
      name: "Cultural Dance",
      desc: "Experience the rhythm, music, and colors of our cultural fest.",
      time: "2:00 PM",
      location: "Main Auditorium",
    },
    {
      name: "Photography Contest",
      desc: "Capture the best moments and showcase your creativity.",
      time: "12:00 PM",
      location: "Open Stage",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
    
      <div
        style={{
          backgroundColor: "#17a2b8",
          color: "white",
          padding: "15px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: "22px",
            fontWeight: "700",
          }}
        >
          <div
            style={{
              width: "35px",
              height: "35px",
              backgroundColor: "white",
              borderRadius: "50%",
              marginRight: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#17a2b8",
            }}
          >
            🎓
          </div>
          FestFlow
        </div>

        <button
          onClick={() => router.push('/profile')}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#28a745",
            color: "white",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(40, 167, 69, 0.2)"
          }}
        >
          My Profile 👤
        </button>
      </div>

      {/* Event List */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "50px auto",
          padding: "0 20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#222",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Explore Events 🎉
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "25px",
          }}
        >
          {events.map((event, index) => (
            <div
              key={index}
              onClick={() => router.push("/event")}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "25px",
                border: "1px solid #e0e0e0",
               
                cursor: "pointer",
              }}
             
            >
              <h2
                style={{
                  color: "#17a2b8",
                  fontSize: "22px",
                  marginBottom: "10px",
                }}
              >
                {event.name}
              </h2>
              <p
                style={{
                  color: "#555",
                  fontSize: "15px",
                  marginBottom: "10px",
                  lineHeight: "1.6",
                }}
              >
                {event.desc}
              </p>
              <p style={{ color: "#777", fontSize: "14px", marginBottom: "4px" }}>
                🕒 {event.time}
              </p>
              <p style={{ color: "#777", fontSize: "14px" }}>
                📍 {event.location}
              </p>
            </div>
          ))}
         
        </div>
          <button
          onClick={() => router.push('/home')}
          style={{
            marginTop: "30px",
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            width: "20%"
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}