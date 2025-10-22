import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardStudent() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    if (storedUser.role !== "student") {
      if (storedUser.role === "admin") navigate("/admin");
      else navigate("/dashboard-teacher");
      return;
    }
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>🎓 Student Dashboard</h1>
      <p>Salom, <b>{user.name}</b>!</p>
      <p>Bu yerda siz IELTS mock testlarni topshirishingiz va natijalaringizni ko‘rishingiz mumkin.</p>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            backgroundColor: "crimson",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Chiqish
        </button>
      </div>
    </div>
  );
}
