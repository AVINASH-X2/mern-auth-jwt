import React from 'react'
import {useEffect, useState} from "react";
import axios from "axios";


const Dashboard = () => {
    const [message, setMessage] = useState("");

    useEffect(()=>{
        const fetchData = async() =>{
            try{
                const token = localStorage.getItem("token");

                if(!token){
                    window.location.href="/"
                }

                const res = await axios.get("http://localhost:5000/dashboard", {
                    headers:{
                        Authorization: token,
                    },
                });

                setMessage(res.data.message);
            }catch(err){
                console.log(err);
            }
        };

        fetchData();
    }, []);

  return (
    <div>
      <h1>This is Dashboard</h1>
      <p>{message}</p>

      <button onClick={() =>{
        localStorage.removeItem("token");
        window.location.href="/";
      }}>
      Logout 
      </button>
    </div>
  )
}

export default Dashboard
