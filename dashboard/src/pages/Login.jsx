import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ phone: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg(""); // Eski xabarni tozalash
    try {
      const res = await axios.post("http://localhost:5000/api/login", form);

      // Foydalanuvchini localStorage ga saqlaymiz
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setMsg(res.data.message || "Kirish muvaffaqiyatli!");

      // 🔹 Rolga qarab yo‘naltirish
      const role = res.data.user?.role;
      if (role === "admin") navigate("/admin");
      else if (role === "teacher") navigate("/dashboard-teacher");
      else navigate("/dashboard-student");
    } catch (err) {
      setMsg(err.response?.data?.error || "Xato yuz berdi!");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>🔐 Tizimga kirish</h2>
      <form onSubmit={handleLogin} style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Telefon raqam (+998...)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{
            display: "block",
            marginBottom: 10,
            width: "100%",
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
          required
        />
        <input
          type="password"
          placeholder="Parol"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{
            display: "block",
            marginBottom: 10,
            width: "100%",
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
          required
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Kirish
        </button>
      </form>

      {msg && (
        <p
          style={{
            marginTop: "15px",
            color: msg.includes("xato") || msg.includes("Xato") ? "red" : "green",
          }}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
