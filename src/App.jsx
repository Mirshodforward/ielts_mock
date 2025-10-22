import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import DashboardTeacher from "./pages/DashboardTeacher";
import DashboardStudent from "./pages/DashboardStudent";
import DashboardOrganization from "./pages/DashboardOrganization";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/dashboard-teacher" element={<DashboardTeacher />} />
        <Route path="/dashboard-student" element={<DashboardStudent />} />
        <Route path="/dashboard-organization" element={<DashboardOrganization />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
