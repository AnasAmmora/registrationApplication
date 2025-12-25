import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Welcome from "../src/pages/Welcome";
import Login from "../src/pages/Login";
import Register from "../src/pages/Register";
import Profile from "../src/pages/Profile";
import { useAuth } from "./context/Auth";
import { Toaster } from "react-hot-toast";



function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/profile" /> : <Login/>} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/profile" /> : <Register/>} />
        <Route path="/profile" element={isAuthenticated ? <Profile/> : <Navigate to="/login" />} />
      </Routes>
      <Toaster/>
    </Router>
  );
}

export default App;
