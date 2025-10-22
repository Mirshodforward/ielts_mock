import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [org, setOrg] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  // 🔹 Kirgan userni tekshirish
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    if (storedUser.role !== "admin") {
      if (storedUser.role === "teacher") navigate("/dashboard-teacher");
      else navigate("/dashboard-student");
      return;
    }
    setUser(storedUser);
    fetchUsers();
    fetchOrganizations();
  }, []);

  // 🔹 Barcha foydalanuvchilarni olish
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Barcha tashkilotlarni olish
  const fetchOrganizations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/organizations");
      setOrganizations(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Tashkilot qo‘shish
  const addOrganization = async (e) => {
    e.preventDefault();
    if (!org.name || !org.phone || !org.email || !org.password) {
      setMessage("❌ Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/admin/organizations", org);
      setMessage(`✅ Tashkilot qo‘shildi: ${res.data.name}`);
      setOrg({ name: "", phone: "", email: "", password: "" });
      fetchOrganizations();
      fetchUsers();
    } catch (err) {
      setMessage("Xato: " + (err.response?.data?.error || err.message));
    }
  };

  // 🔹 Teacher tayinlash
  const assignTeacher = async (userId) => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/assign-teacher", {
        user_id: userId,
      });
      setMessage(`👨‍🏫 ${res.data.full_name} endi teacher bo‘ldi`);
      fetchUsers();
    } catch (err) {
      setMessage("Xato: " + (err.response?.data?.error || err.message));
    }
  };

  if (!user) return null;

  return (
    <div style={{ padding: "30px" }}>
      <h1>👑 Admin Panel</h1>
      <p>Xush kelibsiz, <b>{user.name}</b>!</p>

      <div style={{ marginTop: "30px", display: "flex", gap: "50px", alignItems: "flex-start" }}>
        {/* --------- Tashkilotlar qo‘shish bo‘limi --------- */}
        <div style={{ flex: 1 }}>
          <h3>🏢 Yangi tashkilot qo‘shish</h3>
          <form onSubmit={addOrganization}>
            <input
              type="text"
              placeholder="Tashkilot nomi"
              value={org.name}
              onChange={(e) => setOrg({ ...org, name: e.target.value })}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Telefon raqam (+998...)"
              value={org.phone}
              onChange={(e) => setOrg({ ...org, phone: e.target.value })}
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Email"
              value={org.email}
              onChange={(e) => setOrg({ ...org, email: e.target.value })}
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Parol"
              value={org.password}
              onChange={(e) => setOrg({ ...org, password: e.target.value })}
              style={inputStyle}
            />
            <button style={btnStyle}>Qo‘shish</button>
          </form>
        </div>

        {/* --------- Foydalanuvchilar jadvali --------- */}
        <div style={{ flex: 2 }}>
          <h3>👥 Barcha foydalanuvchilar</h3>
          <table
            border="1"
            cellPadding="8"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead style={{ background: "#f3f3f3" }}>
              <tr>
                <th>ID</th>
                <th>Ism</th>
                <th>Telefon</th>
                <th>Role</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.full_name}</td>
                  <td>{u.phone}</td>
                  <td>{u.role}</td>
                  <td>
                    {u.role !== "teacher" && u.role !== "admin" && (
                      <button onClick={() => assignTeacher(u.id)}>Teacher qil</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --------- Tashkilotlar jadvali --------- */}
      <div style={{ marginTop: "50px" }}>
        <h3>🏢 Tashkilotlar ro‘yxati</h3>
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead style={{ background: "#f3f3f3" }}>
            <tr>
              <th>ID</th>
              <th>Nomi</th>
              <th>Telefon</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {organizations.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.name}</td>
                <td>{o.phone}</td>
                <td>{o.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --------- Xabar --------- */}
      {message && (
        <p
          style={{
            marginTop: "30px",
            color: message.startsWith("✅") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

// 🔹 Style helperlar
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
