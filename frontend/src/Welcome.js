import React from "react";

function Welcome() {

  const username = localStorage.getItem("username");

  const handleLogout = () => {

    localStorage.removeItem("username");

    window.location.href = "/";

  };

  if (!username) {

    window.location.href = "/";

  }

  return (

    <div style={styles.container}>

      <div style={styles.card}>

        <h1>Welcome, {username} 🎉</h1>

        <p>You have successfully logged in.</p>

        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>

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
    textAlign:"center",
    boxShadow:"0 10px 30px rgba(0,0,0,0.2)"
  },

  button:{
    marginTop:"20px",
    padding:"10px 20px",
    background:"#667eea",
    color:"white",
    border:"none",
    cursor:"pointer"
  }

};

export default Welcome;