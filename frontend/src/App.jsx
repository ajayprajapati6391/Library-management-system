import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./componenets/Login";
import Register from "./componenets/Register";
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from "./pages/UserDashboard";
import Home from "./pages/Home";
import Header from "./componenets/Header";
import Footer from "./componenets/Footer";
function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  return (
    <>
      <Header setShowLogin={setShowLogin} />

      {/* Login Modal */}
      {showLogin && (
        <Login
          setShowLogin={setShowLogin}
          setShowSignup={setShowSignup}
        />
      )}

      {/* Registation Modal */}
      {showSignup && (
        <Register
          setShowLogin={setShowLogin}
          setShowSignup={setShowSignup}
        />
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admindashboard/*" element={<AdminDashboard />} />
        <Route path="/userdashboard/*" element={<UserDashboard />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;