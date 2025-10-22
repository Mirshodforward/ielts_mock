import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardTeacher() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    if (storedUser.role !== "teacher") {
      if (storedUser.role === "admin") navigate("/admin");
      else navigate("/dashboard-student");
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
      <h1>👨‍🏫 Teacher Dashboard</h1>
      <p>Xush kelibsiz, <b>{user.name}</b>!</p>
      <p>Bu yerda siz testlar yaratishingiz, natijalarni ko‘rishingiz va studentlarni boshqarishingiz mumkin.</p>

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
