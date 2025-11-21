"use client"
import { useRouter } from 'next/navigation';

function Login() {
  const router = useRouter();
  let email = "";
  let password = "";

  return (
    <div style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        backgroundColor: "white",
        borderRadius: "15px",
        padding: "40px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "400px",
        textAlign: "center"
      }}>
        <h1 style={{
          color: "#333",
          fontSize: "36px",
          fontWeight: "700",
          marginBottom: "30px",
          textShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>Login to Fest Flow</h1>
        <input
          placeholder="Username"
          onChange={(event) => email = event.target.value}
          style={{
            width: "100%",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "16px",
            backgroundColor: "#f9f9f9",
            transition: "border-color 0.3s ease",
            outline: "none"
          }}
     
        />
        <input
          placeholder="Password"
          type="password"
          onChange={(event) => password = event.target.value}
          style={{
            width: "100%",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "16px",
            backgroundColor: "#f9f9f9",
            transition: "border-color 0.3s ease",
            outline: "none"
          }}
        
        />
        <button
          onClick={() => router.push('/home')}
          style={{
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
            boxShadow: "0 4px 15px rgba(40, 167, 69, 0.3)"
          }}>
        
          Login
        </button>
        <p style={{
          color: "#666",
          fontSize: "14px",
          marginTop: "20px"
        }}>New user? <a href="/signin" style={{ color: "#667eea", textDecoration: "none" }}>Sign up</a></p>
      </div>
    </div>
  );
}

export default Login;