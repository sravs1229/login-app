
import React, { useState, useEffect } from "react";
import axios from "axios";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    if (savedUser) setUsername(savedUser);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/login",
        { username, password }
      );

      if (response.status === 200) {
        localStorage.setItem("username", username);
        window.location.href = "/welcome";
      }

    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login
          </button>

        </form>

        {error && <p style={styles.error}>{error}</p>}

      </div>
    </div>
  );
}

const styles = {
  container:{
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    height:"100vh",
    background:"linear-gradient(135deg,#667eea,#764ba2)"
  },

  card:{
    background:"white",
    padding:"40px",
    borderRadius:"10px",
    width:"320px",
    textAlign:"center",
    boxShadow:"0 10px 30px rgba(0,0,0,0.2)"
  },

  input:{
    width:"100%",
    padding:"10px",
    marginTop:"15px"
  },

  button:{
    width:"100%",
    padding:"10px",
    marginTop:"20px",
    background:"#667eea",
    color:"white",
    border:"none",
    cursor:"pointer"
  },

  error:{
    color:"red",
    marginTop:"15px"
  }
};

export default Login;
