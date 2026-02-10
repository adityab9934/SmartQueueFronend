import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                username,
                password
            });
            const user = response.data;

            // 🛑 SECURITY CHECK: Strictly block Patients
            if (user.role === 'PATIENT') {
                alert("🚫 Access Denied: Patients must use the Patient Portal.");
                return;
            }

            // If Admin or Doctor, let them in
            onLoginSuccess(user);
            navigate('/dashboard'); 

        } catch (error) {
            alert("Login Failed: " + (error.response?.data || "Check credentials"));
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={{color: "#dc3545", marginBottom: "10px"}}>Admin Login</h2>
                <p style={{color: "#666", marginBottom: "30px"}}>Restricted area for Doctors & Admins</p>
                
                <form onSubmit={handleLogin}>
                    <div style={{textAlign: "left", marginBottom: "15px"}}>
                        <label>Username / Email:</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            style={styles.input} 
                            required 
                        />
                    </div>

                    <div style={{textAlign: "left", marginBottom: "15px"}}>
                        <label>Password:</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            style={styles.input} 
                            required 
                        />
                    </div>

                    <button type="submit" style={styles.button}>Secure Login</button>
                </form>

                {/* <p style={{marginTop: "20px", fontSize: "14px"}}>
                    Are you a Patient? <span onClick={() => navigate('/')} style={styles.link}>Go to Patient Portal</span>
                </p> */}
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#2c3e50" }, // Dark background for Admin
    card: { width: "350px", padding: "40px", background: "white", borderRadius: "8px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", textAlign: "center" },
    input: { width: "100%", padding: "12px", marginTop: "5px", borderRadius: "5px", border: "1px solid #ccc", boxSizing: "border-box" },
    button: { width: "100%", padding: "12px", background: "#dc3545", color: "white", border: "none", borderRadius: "5px", fontSize: "16px", cursor: "pointer", marginTop: "15px" },
    link: { color: "#007bff", cursor: "pointer", textDecoration: "underline" }
};

export default AdminLogin;