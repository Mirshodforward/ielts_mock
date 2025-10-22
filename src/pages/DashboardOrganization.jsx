import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function DashboardOrganization() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [teacherForm, setTeacherForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  // 🔹 Login tekshirish
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    if (storedUser.role !== "organization") {
      if (storedUser.role === "admin") navigate("/admin");
      else if (storedUser.role === "teacher") navigate("/dashboard-teacher");
      else navigate("/dashboard-student");
      return;
    }
    setUser(storedUser);
    fetchTeachers();
  }, []);

  // 🔹 Barcha o‘qituvchilarni olish
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/organization/teachers");
      setTeachers(res.data);
    } catch (err) {
      console.error("Teacherlarni olishda xato:", err);
    }
  };

  // 🔹 O‘qituvchi qo‘shish
  const addTeacher = async (e) => {
    e.preventDefault();
    if (!teacherForm.full_name || !teacherForm.phone || !teacherForm.email || !teacherForm.password) {
      setMessage("❌ Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/organization/add-teacher", teacherForm);
      setMessage(`✅ ${res.data.full_name} o‘qituvchi sifatida qo‘shildi!`);
      setTeacherForm({ full_name: "", phone: "", email: "", password: "" });
      fetchTeachers();
    } catch (err) {
      setMessage("Xato: " + (err.response?.data?.error || err.message));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div style={pageStyle}>
      <header style={headerStyle}>
        <h1>🏢 {user.name} — Organization Dashboard</h1>
        <button style={logoutBtn} onClick={handleLogout}>Chiqish</button>
      </header>

      <section style={cardContainer}>
        {/* 🔹 O‘qituvchi qo‘shish */}
        <div style={card}>
          <h3>👨‍🏫 Yangi o‘qituvchi qo‘shish</h3>
          <form onSubmit={addTeacher}>
            <input
              type="text"
              placeholder="To‘liq ism"
              value={teacherForm.full_name}
              onChange={(e) => setTeacherForm({ ...teacherForm, full_name: e.target.value })}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Telefon raqam (+998...)"
              value={teacherForm.phone}
              onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Email"
              value={teacherForm.email}
              onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Parol"
              value={teacherForm.password}
              onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
              style={inputStyle}
            />
            <button style={btnStyle}>Qo‘shish</button>
          </form>
        </div>

        {/* 🔹 O‘qituvchilar ro‘yxati */}
        <div style={card}>
          <h3>📋 O‘qituvchilar ro‘yxati</h3>
          <table border="1" cellPadding="8" style={tableStyle}>
            <thead style={{ background: "#f3f3f3" }}>
              <tr>
                <th>ID</th>
                <th>Ism</th>
                <th>Telefon</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.full_name}</td>
                  <td>{t.phone}</td>
                  <td>{t.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {message && (
        <p style={{ color: message.startsWith("✅") ? "green" : "red", marginTop: "20px" }}>
          {message}
        </p>
      )}
    </div>
  );
}

// --- STYLE ---
const pageStyle = {
  padding: "40px",
  fontFamily: "Arial, sans-serif",
  background: "#f9f9f9",
  minHeight: "100vh",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "30px",
  background: "#007bff",
  color: "white",
  padding: "15px 20px",
  borderRadius: "10px",
};

const logoutBtn = {
  background: "crimson",
  border: "none",
  color: "white",
  padding: "8px 15px",
  borderRadius: "8px",
  cursor: "pointer",
};

const cardContainer = {
  display: "flex",
  gap: "40px",
  flexWrap: "wrap",
};

const card = {
  flex: "1",
  background: "white",
  borderRadius: "10px",
  padding: "20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  minWidth: "350px",
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  marginBottom: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  borderRadius: "10px",
  overflow: "hidden",
  background: "white",
};
