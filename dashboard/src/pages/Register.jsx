import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [msg, setMsg] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/register", form);
      setMsg(`Ro‘yxatdan o‘tildi: ${res.data.full_name}`);
      setForm({ full_name: "", phone: "", email: "", password: "", confirm: "" });
    } catch (err) {
      setMsg(err.response?.data?.error || "Xato yuz berdi!");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>📝 Ro‘yxatdan o‘tish</h2>
      <form onSubmit={handleRegister}>
        <input
          placeholder="To‘liq ism"
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          style={{ display: "block", marginBottom: 10, width: "100%" }}
        />
        <input
          placeholder="Telefon raqam (+998...)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ display: "block", marginBottom: 10, width: "100%" }}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ display: "block", marginBottom: 10, width: "100%" }}
        />
        <input
          type="password"
          placeholder="Parol"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ display: "block", marginBottom: 10, width: "100%" }}
        />
        <input
          type="password"
          placeholder="Parolni tasdiqlang"
          value={form.confirm}
          onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          style={{ display: "block", marginBottom: 10, width: "100%" }}
        />
        <button style={{ width: "100%" }}>Ro‘yxatdan o‘tish</button>
      </form>
      <p style={{ color: "green" }}>{msg}</p>
    </div>
  );
}
