"use client";
import { useRouter } from 'next/navigation';

function EventPage() {
  const router = useRouter();
  const event = {
    name: 'Hackathon',
    description: 'Compete in exciting coding challenges and build innovative solutions with your team.',
    rules: 'Teams of 2–4 members are allowed. No plagiarism. Follow ethical coding standards throughout.',
    location: 'Auditorium Hall, Main Campus',
    time: '4:00 PM – 10:00 PM'
  };

  return (
    <div style={{
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: "#17a2b8",
        color: "white",
        padding: "15px 30px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "700"
        }}>
          <div style={{
            width: "35px",
            height: "35px",
            backgroundColor: "white",
            borderRadius: "50%",
            marginRight: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#17a2b8",
            fontSize: "18px"
          }}>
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

      <div style={{
        maxWidth: "800px",
        margin: "40px auto",
        backgroundColor: "white",
        borderRadius: "15px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        lineHeight: "1.8"
      }}>
        <h1 style={{
          color: "#333",
          fontSize: "38px",
          fontWeight: "700",
          textAlign: "center",
          marginBottom: "35px"
        }}>{event.name}</h1>

        <div style={{ marginBottom: "30px" }}>
          <h2 style={sectionHeading}>Description</h2>
          <p style={sectionText}>{event.description}</p>
        </div>

        <div style={{ marginBottom: "30px" }}>
          <h2 style={sectionHeading}>Rules</h2>
          <p style={sectionText}>{event.rules}</p>
        </div>

        <div style={{ marginBottom: "30px" }}>
          <h2 style={sectionHeading}>Location</h2>
          <p style={sectionText}>{event.location}</p>
        </div>

        <div style={{ marginBottom: "30px" }}>
          <h2 style={sectionHeading}>Time</h2>
          <p style={sectionText}>{event.time}</p>
        </div>

        <hr style={{ margin: "40px 0" }} />

        <h2 style={{
          color: "#333",
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "26px"
        }}>Register for the Event</h2>

        <form style={{ textAlign: "center" }}>
          <input type="text" placeholder="Full Name" required style={inputStyle} />
          <input type="email" placeholder="Email Address" required style={inputStyle} />
          <input type="text" placeholder="Department" required style={inputStyle} />

          <button
            type="submit"
            style={{
              padding: "14px 30px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#28a745",
              color: "white",
              fontSize: "17px",
              fontWeight: "600",
              cursor: "pointer",
              width: "100%",
              marginTop: "20px",
              boxShadow: "0 4px 15px rgba(40, 167, 69, 0.3)"
            }}
          >
            Submit
          </button>
        </form>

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

const sectionHeading = {
  color: "#222",
  fontSize: "22px",
  fontWeight: "600",
  marginBottom: "8px"
};

const sectionText = {
  color: "#555",
  fontSize: "16px",
  lineHeight: "1.7",
  marginBottom: "10px"
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "14px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
  outline: "none"
};

export default EventPage;