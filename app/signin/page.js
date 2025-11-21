"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

function SignUpPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("participant");

  const handleSignUp = () => {

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill in all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Role:", role);

   
    if (role === "admin") {
      alert("Admin registered successfully! Redirecting to Login...");
      router.push("/login"); // change this path if your login page is named differently
    } 
  
    else {
      alert("Sign-up successful!");
      router.push("/home");
    }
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
          Sign Up for Fest Flow
        </h1>

      
        <input
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Email"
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
          placeholder="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={inputStyle}
        />

        <div style={{ margin: "20px 0", textAlign: "center" }}>
          <label
            style={{
              fontSize: "16px",
              color: "#333",
              display: "block",
              marginBottom: "10px",
            }}
          >
            Are you an Admin or Participant?
          </label>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <label style={{ fontSize: "16px", color: "#333" }}>
              <input
                type="radio"
                value="admin"
                checked={role === "admin"}
                onChange={(e) => setRole(e.target.value)}
                style={{ marginRight: "5px" }}
              />
              Admin
            </label>
            <label style={{ fontSize: "16px", color: "#333" }}>
              <input
                type="radio"
                value="participant"
                checked={role === "participant"}
                onChange={(e) => setRole(e.target.value)}
                style={{ marginRight: "5px" }}
              />
              Participant
            </label>
          </div>
        </div>

       
        <button onClick={handleSignUp} style={buttonStyle}>
          Sign Up
        </button>

        <p
          style={{
            color: "#666",
            fontSize: "14px",
            marginTop: "20px",
          }}
        >
          Already have an account?{" "}
          <a href="/login" style={{ color: "#667eea", textDecoration: "none" }}>
            Login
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

export default SignUpPage;