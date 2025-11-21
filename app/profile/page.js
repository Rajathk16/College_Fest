"use client"


import { useRouter } from 'next/navigation'

function ProfilePage() {
 
  const router = useRouter();

  const userData = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com"
  };

 
  const registeredEvents = [
    { title: 'Hackathon', time: '4:00 PM - 10:00 PM', status: 'Registered' },
    { title: 'Cultural Dance', time: '2:00 PM - 4:00 PM', status: 'Registered' }
  ];


  const notifications = [
    { message: 'Hackathon starts in 1 hour!', time: '3:00 PM' },
    { message: 'New event: Tech Workshop added to schedule.', time: 'Yesterday' },
    { message: 'Registration confirmed for Cultural Dance.', time: '2 days ago' }
  ];

  return (
    <div style={{
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        backgroundColor: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
      }}>

       
        <div style={{ 
          marginBottom: "30px",
          padding: "20px",
          border: "1px solid #c3cfe2",
          borderRadius: "10px",
          backgroundColor: "#e6f0ff", // Light blue background
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)"
        }}>
          <h2 style={{ color: "#333", fontSize: "28px", fontWeight: "700", marginBottom: "5px" }}>
            Welcome, {userData.name}
          </h2>
          <p style={{ color: "#007bff", fontSize: "16px", margin: "0" }}>
            Email: <span style={{ fontWeight: "600" }}>{userData.email}</span>
          </p>
        </div>

        {/* Header Section */}
        <div style={{
          display: "flex", 
          flexDirection: "column", 
          alignItems: "flex-start", 
          marginBottom: "40px",
          gap: "20px" 
        }}>
          
         
          <h1 style={{
            color: "#333",
            fontSize: "32px",
            fontWeight: "700",
            margin: "0",
            textAlign: "left",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>Personal Dashboard</h1>
        </div>

        <div style={{ marginBottom: "40px" }}>
          <h2 style={{ color: "#333", fontSize: "24px", marginBottom: "15px" }}>My Registered Events</h2>
          {registeredEvents.length > 0 ? (
            registeredEvents.map((event, index) => (
              <div key={index} style={{
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "15px",
                backgroundColor: "#fafafa",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}>
                <h3 style={{
                  margin: "0 0 8px 0",
                  color: "#333",
                  fontSize: "20px",
                  fontWeight: "600"
                }}>{event.title}</h3>
                <p style={{
                  margin: "0",
                  color: "#666",
                  fontSize: "16px",
                  lineHeight: "1.5"
                }}>Time: {event.time} | Status: {event.status}</p>
              </div>
            ))
          ) : (
            <p style={{ color: "#666", fontSize: "16px" }}>No registered events yet.</p>
          )}
        </div>
        <div>
          <h2 style={{ color: "#333", fontSize: "24px", marginBottom: "15px" }}>Notifications</h2>
          {notifications.length > 0 ? (
            notifications.map((notif, index) => (
              <div key={index} style={{
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "15px",
                backgroundColor: "#fafafa",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}>
                <p style={{
                  margin: "0 0 8px 0",
                  color: "#333",
                  fontSize: "16px"
                }}>{notif.message}</p>
                <small style={{
                  color: "#666",
                  fontSize: "14px"
                }}>{notif.time}</small>
              </div>
            ))
          ) : (
            <p style={{ color: "#666", fontSize: "16px" }}>No notifications.</p>
          )}
        </div>
       
          <button
            onClick={() => router.push('/home')} 
            style={{
              padding: "12px 24px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#007bff",
              color: "white",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
              boxShadow: "0 4px 15px rgba(0, 123, 255, 0.3)"
            }}
          >
            Back to Home
          </button>
      </div>
    </div>
  );
}

export default ProfilePage;