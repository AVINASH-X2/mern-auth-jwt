import Login from "./Login"
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import {BrowserRouter, Routes, Route} from "react-router-dom";



import './App.css'

function App() {
  return (
    <BrowserRouter>
    <Routes>
          <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>

    </BrowserRouter>
  )
}

export default App
