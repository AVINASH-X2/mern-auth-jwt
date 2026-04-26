import React from 'react'
import {useState} from "react"
import { Link } from "react-router-dom";
import axios from "axios"


const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async() => {
        try{
            await axios.post("http://localhost:5000/register",{
                email,
                password,
            });

            alert("Registred Successfully");

            window.location.href="/";
        }catch(err){
            if(err.response?.data?.message){
                alert(err.response.data.message);
            }else{
                alert("Registration Failed");
            }
            console.log(err);
        }
    };

  return (
    <div>
      <h1>This is Registration Page</h1>

      <input 
        type="email"
        placeholder="Email"
        onChange={(e)=> setEmail(e.target.value)}
      />
      <br/><br/>

      <input 
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br/><br/>

    <button onClick={handleRegister}>Register</button>

          <br/><br/>


    <Link to="/">Back to Login</Link>
    </div>
  )
}

export default Register
