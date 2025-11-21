"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

function AdminPage() {
  const router = useRouter();
  
  const submissions = [
    { id: 1, name: 'John Doe', event: 'Hackathon', status: 'Pending' },
    { id: 2, name: 'Jane Smith', event: 'Cultural Dance', status: 'Verified' },
    { id: 3, name: 'Alice Johnson', event: 'Tech Workshop', status: 'Pending' }
  ];


  const handleAddEvent = () => {
    
    console.log(" The 'Add New Event' button was clicked.");
  };

  const profileButtonStyles = {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#28a745",
    color: "white",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s ease, transform 0.2s ease",
    boxShadow: "0 4px 10px rgba(40, 167, 69, 0.2)"
  };
  
  const AddEventButton = () => (
    <button
      onClick={handleAddEvent}
      style={{
        backgroundColor: '#4a77e5',
        color: 'white',
        padding: '12px 25px',
        fontSize: '16px',
        fontWeight: '600',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        boxShadow: '0 4px 10px rgba(74, 119, 229, 0.4)',
        transition: 'background-color 0.2s', 
      }}
    >
      + Add New Event
    </button>
  );

  return (
    <div style={{
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
     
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
          onClick={() => router.push('/login')}
          style={profileButtonStyles}
        >
          Back to Login
        </button>
      </div>
      <div style={{
        maxWidth: "1000px",
        margin: "0 auto",
        backgroundColor: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{
          color: "#333",
          fontSize: "36px",
          fontWeight: "700",
          marginBottom: "30px",
          textAlign: "center",
          textShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>Admin Dashboard</h1>
        <h2 style={{ color: "#333", fontSize: "24px", marginBottom: "20px" }}>Submissions Management</h2>
        
    
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          marginBottom: "30px"
        }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <th style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                textAlign: "left",
                fontSize: "16px",
                fontWeight: "600",
                color: "#333"
              }}>Name</th>
              <th style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                textAlign: "left",
                fontSize: "16px",
                fontWeight: "600",
                color: "#333"
              }}>Event</th>
              <th style={{
                border: "1px solid #e0e0e0",
                padding: "15px",
                textAlign: "left",
                fontSize: "16px",
                fontWeight: "600",
                color: "#333"
              }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map(sub => (
              <tr key={sub.id} style={{
                transition: "background-color 0.2s ease",
                cursor: "pointer"
              }}>
                <td style={{
                  border: "1px solid #e0e0e0",
                  padding: "15px",
                  fontSize: "16px",
                  color: "#666"
                }}>{sub.name}</td>
                <td style={{
                  border: "1px solid #e0e0e0",
                  padding: "15px",
                  fontSize: "16px",
                  color: "#666"
                }}>{sub.event}</td>
                <td style={{
                  border: "1px solid #e0e0e0",
                  padding: "15px",
                  fontSize: "16px",
                  color: sub.status === 'Verified' ? "#28a745" : "#ffc107",
                  fontWeight: "500"
                }}>{sub.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'flex-end', 
          paddingTop: '20px' 
        }}>
          <AddEventButton />
        </div>

      </div>
    </div>
  );
}

export default AdminPage;