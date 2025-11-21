"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [institutePassword, setInstitutePassword] = useState("");

 
  const SECRET_KEY = "admin123";

  const handleLogin = () => {
    if (!email || !password || !institutePassword) {
      alert("Please fill all fields!");
      return;
    }

    if (institutePassword !== SECRET_KEY) {
      alert("Invalid Institute Password!");
      return;
    }

    // if correct
    console.log("Admin Email:", email);
    console.log("Password:", password);
    alert("Welcome Admin!");
    router.push("/admin");
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "15px",
          padding: "40px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#333",
            fontSize: "36px",
            fontWeight: "700",
            marginBottom: "30px",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          Admin Login - Fest Flow
        </h1>

        <input
          placeholder="Admin Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
       
        />

      
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
         
        />

        <input
          placeholder="Institute Password"
          type="password"
          value={institutePassword}
          onChange={(e) => setInstitutePassword(e.target.value)}
          style={inputStyle}
      
        />

        <button onClick={handleLogin} style={buttonStyle}>
          Login
        </button>

        <p
          style={{
            color: "#666",
            fontSize: "14px",
            marginTop: "20px",
          }}
        >
          Not an admin?{" "}
          <a href="/" style={{ color: "#667eea", textDecoration: "none" }}>
            Go to Participant Login
          </a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  margin: "10px 0",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "16px",
  backgroundColor: "#f9f9f9",
  transition: "border-color 0.3s ease",
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  margin: "20px 0",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#28a745",
  color: "white",
  fontSize: "18px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "background-color 0.3s ease, transform 0.2s ease",
  boxShadow: "0 4px 15px rgba(40, 167, 69, 0.3)",
};

export default AdminLogin;