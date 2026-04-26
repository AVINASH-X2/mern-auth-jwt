import React from 'react'
import axios from "axios";
import { useState } from "react";
import {Link} from "react-router-dom"


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try{
            const res = await axios.post("http://localhost:5000/login", {
                email, 
                password,
            });

            localStorage.setItem("token", res.data.token);
            window.location.href ="/dashboard";

            alert("Login Succesfull");
        }catch(err){
            alert("Loginf failed");
            console.log(err);
        }
    };

  return (
    <div style={{textAlign: "center", marginTop: "100px"}}>
      <h1>Login</h1>

    <input 
    type="email"
    placeholder="Email"
    onChange={(e) => setEmail(e.target.value)}
    />

    <br/><br />

    <input 
    type="password"
    placeholder="password"
    onChange = {(e) => setPassword(e.target.value)}
    />

    <br /> <br />

    <button onClick={handleLogin}>Login</button>

        <br /> <br />


    <Link to="/register">Create Account</Link>

    </div>
  );
};

export default Login
