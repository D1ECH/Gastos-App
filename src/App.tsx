// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login.tsx'
import Dashboard from "./pages/Dashboard";
import { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(savedUser);
  }, []);

  return user ? <Dashboard /> : <Login />;

}

export default App
